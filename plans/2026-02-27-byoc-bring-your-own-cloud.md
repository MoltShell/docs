# Bring Your Own Cloud (BYOC) Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Allow users to connect their own GCP project so VMs run in their cloud account. MoltShell manages the lifecycle (start/stop/suspend) but cannot access the user's data.

**Architecture:** User provides a GCP service account key with `compute.instanceAdmin.v1` role. MoltShell stores it encrypted in D1, uses it for VM operations instead of the default MoltShell service account. All existing VM management functions get a credentials parameter. Dashboard gets a "Connect Your Cloud" UI.

**Tech Stack:** Cloudflare Worker, D1, GCP Compute Engine API, React, TypeScript

---

## Prerequisites

- Landing page redesign shipped (plan: `2026-02-27-landing-page-redesign.md`)
- User flow for MoltShell-managed VMs still working

---

## Task 1: Create `cloud_configs` D1 Table

**Files:**
- Modify: `app/launcher/src/db/schema.sql` (or migration file)
- Create: `app/launcher/src/db/cloud-configs.ts`

**Schema:**

```sql
CREATE TABLE IF NOT EXISTS cloud_configs (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  provider TEXT NOT NULL DEFAULT 'gcp',
  project_id TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT 'us-central1-a',
  credentials_encrypted TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(user_id)
);
```

**CRUD functions in `cloud-configs.ts`:**
- `getCloudConfig(db, userId)` — returns config or null
- `upsertCloudConfig(db, userId, config)` — insert or replace
- `deleteCloudConfig(db, userId)` — remove config

**Encryption:** AES-GCM using a `ENCRYPTION_KEY` env var in the Worker. Encrypt before storing, decrypt when loading.

---

## Task 2: API Endpoints for Cloud Config

**Files:**
- Modify: `app/launcher/src/index.ts` (add routes)
- Create: `app/launcher/src/routes/cloud-config.ts`

**Endpoints:**

```
GET  /api/cloud-config       — returns { configured: bool, projectId, region } (never returns credentials)
POST /api/cloud-config       — accepts { serviceAccountKey: string, region?: string }
                               validates key, extracts projectId, encrypts, stores
DELETE /api/cloud-config     — removes cloud config, switches user back to MoltShell-managed
```

**POST validation:**
1. Parse JSON key, extract `project_id`, `client_email`
2. Test the key: call `compute.zones.list` to verify permissions
3. If valid, encrypt and store
4. Return `{ projectId, region, clientEmail }`

---

## Task 3: Modify VM Management to Accept Per-User Credentials

**Files:**
- Modify: `app/launcher/src/gcp/compute.ts` (or wherever GCP API calls live)

**Change:** Every function that calls GCP Compute Engine API needs to accept optional credentials:

```typescript
// Before
async function createInstance(env: Env, name: string, ...): Promise<Instance>

// After
async function createInstance(env: Env, name: string, ..., cloudConfig?: CloudConfig): Promise<Instance>
```

**Logic:**
```typescript
const credentials = cloudConfig
  ? decrypt(cloudConfig.credentials_encrypted, env.ENCRYPTION_KEY)
  : env.GCP_SERVICE_ACCOUNT_KEY;
const projectId = cloudConfig?.project_id ?? env.GCP_PROJECT_ID;
```

Apply to: `createInstance`, `suspendInstance`, `resumeInstance`, `deleteInstance`, `getInstance`

---

## Task 4: Firewall Setup for BYOC Projects

**Files:**
- Modify: `app/launcher/src/gcp/compute.ts`

**When user connects their cloud (POST /api/cloud-config):**
1. Create firewall rule `moltshell-allow-cf` in their project
2. Allow TCP ingress on terminal port range from Cloudflare IP ranges only
3. Same rules as MoltShell's own project

**GCP API call:**
```
POST https://compute.googleapis.com/compute/v1/projects/{PROJECT}/global/firewalls
{
  name: "moltshell-allow-cloudflare",
  allowed: [{ IPProtocol: "tcp", ports: ["3000-3100"] }],
  sourceRanges: [CLOUDFLARE_IPS],
  targetTags: ["moltshell"]
}
```

---

## Task 5: Multi-Project Idle Shutdown

**Files:**
- Modify: `app/launcher/src/cron/idle-checker.ts`

**Change:** Currently the idle checker assumes all VMs are in one project. Update to handle BYOC VMs:

```typescript
// For each idle sandbox:
const cloudConfig = await getCloudConfig(db, sandbox.userId);
await suspendInstance(env, sandbox.name, cloudConfig); // passes user's credentials or falls back to default
```

The `getIdleSandboxes()` query already returns `userId` via the JOIN — no SQL changes needed.

---

## Task 6: Dashboard UI — "Connect Your Cloud"

**Files:**
- Create: `app/src/components/CloudConfigCard.tsx`
- Modify: `app/src/pages/DashboardPage.tsx`

**UI:** A card on the dashboard (below the sandbox card):

**State: Not connected:**
```
┌─────────────────────────────────────────┐
│ Bring Your Own Cloud                    │
│                                         │
│ Run your VM in your own GCP project.    │
│ MoltShell manages the lifecycle — you   │
│ keep full control of your data.         │
│                                         │
│ [Connect GCP Project]                   │
│                                         │
│ Setup guide ↗                           │
└─────────────────────────────────────────┘
```

**State: Connected:**
```
┌─────────────────────────────────────────┐
│ ✓ Your Cloud Connected                  │
│                                         │
│ Project: my-project-123                 │
│ Region:  us-central1-a                  │
│                                         │
│ [Disconnect]                            │
└─────────────────────────────────────────┘
```

**Connect flow:**
1. Modal with setup instructions (gcloud one-liner)
2. Textarea to paste service account key JSON
3. Submit → POST /api/cloud-config → validates → shows success
4. Next VM creation uses user's project

---

## Task 7: Setup Guide Page

**Files:**
- Create: `app/src/pages/ByocGuidePage.tsx`
- Modify: `app/src/App.tsx` (add route)

**Content:** Step-by-step guide with copy-pasteable commands:

1. Create a GCP project (or use existing)
2. Enable Compute Engine API
3. Run the gcloud one-liner to create service account + key
4. Paste the key into MoltShell
5. Done — next VM creation uses your project

Include the `gcloud` command block that users can copy.

---

## Task 8: Trust Section on Landing Page

**Files:**
- Modify: `app/src/pages/LandingPage.tsx`

Add a section between Feature Grid and Comparison Table:

```tsx
{/* Trust Section */}
<RevealSection>
  <section className="px-4 py-12 md:px-8 md:py-16">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[var(--color-cli-text-dim)] mb-4">
        YOUR MACHINE. YOUR DATA.
      </p>
      <p className="text-sm md:text-base text-[var(--color-cli-text-dim)] mb-6 max-w-xl mx-auto leading-relaxed">
        Each user gets a dedicated VM — not a shared container.
        The terminal server is{' '}
        <a href="https://github.com/MoltShell/terminal-server" className="text-[var(--color-cli-accent)] underline">
          open source
        </a>
        . Your tokens, code, and files never leave your VM.
      </p>
      <p className="text-sm md:text-base text-[var(--color-cli-text-dim)] max-w-xl mx-auto leading-relaxed">
        Want full control?{' '}
        <span className="text-[var(--color-cli-text)]">Bring Your Own Cloud</span>
        {' '}— connect your GCP project. Your VM runs in your account.
        We manage the lifecycle. We can't access your data.
      </p>
    </div>
  </section>
</RevealSection>
```

---

## Estimated Effort

| Task | Time |
|---|---|
| D1 table + CRUD | 2 hours |
| API endpoints | 3 hours |
| VM management refactor | 3 hours |
| Firewall setup | 2 hours |
| Multi-project idle shutdown | 1 hour |
| Dashboard UI | 3 hours |
| Setup guide page | 2 hours |
| Trust section (landing page) | 1 hour |
| **Total** | **~2-3 days** |

---

## Implementation Order

1. Trust section on landing page (Task 8) — ships with landing page redesign
2. D1 table (Task 1) → API endpoints (Task 2) → VM management refactor (Task 3)
3. Firewall (Task 4) → Idle shutdown (Task 5)
4. Dashboard UI (Task 6) → Setup guide (Task 7)
