# Landing Page Redesign — Infrastructure Positioning

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Reposition MoltShell's landing page from "run AI agents from your phone" to "self-managing cloud machines for developers" — update all copy, sections, meta tags, and brand assets.

**Architecture:** Modify existing React components in-place. No new dependencies. All existing components (`LandingPage.tsx`, `AgentBar.tsx`, `FeatureGrid.tsx`, `ComparisonTable.tsx`) get updated copy/data. Two new sections added as inline JSX in `LandingPage.tsx` (no new component files needed — they're simple enough). New brand assets already exist in `public/`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, Vite, lucide-react icons

---

## Brand Assets (already generated)

These files already exist in `app/public/` — do NOT regenerate them:

| File | Purpose |
|---|---|
| `og-image.png` | 1200x630 OG social share image |
| `logo.svg` | `~$ MoltShell` wordmark SVG |
| `icon.svg` | `~$` icon SVG |
| `icon-512.png` | PWA icon 512x512 |
| `icon-192.png` | PWA icon 192x192 |
| `apple-touch-icon.png` | iOS home screen 180x180 |
| `favicon-32.png` | Browser tab favicon 32x32 |

---

## Task 1: Update `index.html` meta tags

**Files:**
- Modify: `app/index.html`

**Step 1: Update all meta tags**

Replace the entire `<head>` content with new positioning copy and asset references:

```html
<link rel="icon" type="image/png" href="/favicon-32.png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

Title:
```
MoltShell — Self-managing cloud machines for developers
```

Description:
```
Your cloud machine. Starts when you need it. Stops when you don't. 30-second setup, auto-suspend on idle, full root Linux VM.
```

OG/Twitter image:
```
https://moltshell.sh/og-image.png
```

OG/Twitter title and description: same as above.

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`
Expected: No errors

**Step 3: Commit**

```bash
git add app/index.html
git commit -m "update meta tags for infrastructure positioning"
```

---

## Task 2: Rewrite hero section in `LandingPage.tsx`

**Files:**
- Modify: `app/src/pages/LandingPage.tsx`

**Step 1: Update hero copy**

Replace the current hero content (inside the `{/* Content */}` div):

- Badge: Keep `SYSTEM ONLINE` with Activity icon (no change)
- H1: Change from `MoltShell` to include the `~$` prompt:
  ```tsx
  <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-3 animate-fade-in">
    <span className="text-[var(--color-cli-accent)]">~$</span>{' '}
    <span className="text-white">MoltShell</span>
  </h1>
  ```
- Subtitle: Replace "Run AI coding agents from your phone." with:
  ```tsx
  <p className="text-lg md:text-xl text-[var(--color-cli-text-dim)] mb-2 animate-slide-up px-2">
    Your cloud machine.{' '}
    <span className="text-[var(--color-cli-text)]">Starts when you need it. Stops when you don't.</span>
  </p>
  ```
- Description: Replace with:
  ```tsx
  <p className="text-sm md:text-base text-[var(--color-cli-text-dim)] max-w-md md:max-w-none mb-8 animate-slide-up px-2">
    A persistent Linux VM with full root access. Set up in 30 seconds.
    Auto-suspends on idle. Resume exactly where you left off.
  </p>
  ```
- CTA button text: Change `GET STARTED` to `GET STARTED FREE`

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/pages/LandingPage.tsx
git commit -m "rewrite hero section with infrastructure positioning"
```

---

## Task 3: Replace demo section with "How It Works"

**Files:**
- Modify: `app/src/pages/LandingPage.tsx`

**Step 1: Replace section 2 (Demo + Value Props)**

Remove the entire `{/* 2. Demo + Value Props */}` RevealSection block (the video + terminal-style cards). Replace with a 3-step lifecycle section:

```tsx
{/* 2. How It Works */}
<RevealSection>
  <section className="px-4 py-12 md:px-8 md:py-16">
    <div className="mx-auto max-w-3xl">
      <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[var(--color-cli-text-dim)] text-center mb-8">
        HOW IT WORKS
      </p>
      <div className="space-y-4">
        <div className="glass-card rounded-xl p-4 md:p-5">
          <p className="text-xs md:text-sm">
            <span className="text-[var(--color-cli-accent)]">1.</span>{' '}
            <span className="text-white font-bold">Create your machine</span>
          </p>
          <p className="text-xs md:text-sm text-[var(--color-cli-text-dim)] mt-1">
            {'>'} One click. 2 vCPU, 4GB RAM, Ubuntu 22.04. Ready in 30 seconds.
          </p>
        </div>
        <div className="glass-card rounded-xl p-4 md:p-5">
          <p className="text-xs md:text-sm">
            <span className="text-[var(--color-cli-accent)]">2.</span>{' '}
            <span className="text-white font-bold">Work. Close your browser.</span>
          </p>
          <p className="text-xs md:text-sm text-[var(--color-cli-text-dim)] mt-1">
            {'>'} VM auto-suspends when idle. Storage preserved. Pennies per day.
          </p>
        </div>
        <div className="glass-card rounded-xl p-4 md:p-5">
          <p className="text-xs md:text-sm">
            <span className="text-[var(--color-cli-accent)]">3.</span>{' '}
            <span className="text-white font-bold">Come back anytime</span>
          </p>
          <p className="text-xs md:text-sm text-[var(--color-cli-text-dim)] mt-1">
            {'>'} Resumes in 30 seconds. Sessions, tokens, files — all intact.
          </p>
        </div>
      </div>
      {/* Demo video (smaller, below steps) */}
      <div className="mt-8 flex justify-center">
        <div className="glass-panel rounded-2xl overflow-hidden w-36 md:w-48">
          <video
            ref={videoRef}
            src="/demo.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full rounded-2xl"
          />
        </div>
      </div>
    </div>
  </section>
</RevealSection>
```

Note: The `videoRef` and `useEffect` for video autoplay stay unchanged.

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/pages/LandingPage.tsx
git commit -m "replace demo section with How It Works lifecycle steps"
```

---

## Task 4: Add "Skip the Cloud Console" contrast section

**Files:**
- Modify: `app/src/pages/LandingPage.tsx`

**Step 1: Add new section after How It Works**

Insert a new `RevealSection` between How It Works and Agent Bar:

```tsx
{/* 3. Skip the Cloud Console */}
<RevealSection>
  <section className="px-4 py-12 md:px-8 md:py-16">
    <div className="mx-auto max-w-4xl">
      <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[var(--color-cli-text-dim)] text-center mb-8">
        SKIP THE CLOUD CONSOLE
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* The old way */}
        <div className="glass-card rounded-xl p-5 md:p-6 opacity-50">
          <p className="text-xs font-bold text-[var(--color-cli-text-dim)] mb-4">THE OLD WAY</p>
          <div className="space-y-2">
            {['Region', 'Instance type', 'VPC & subnet', 'Security groups', 'SSH key pair', 'Storage config', 'IAM role', 'Billing alerts'].map((step) => (
              <div key={step} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded border border-[var(--color-cli-border)]" />
                <span className="text-xs text-[var(--color-cli-text-dim)]">{step}</span>
              </div>
            ))}
            <p className="text-xs text-[var(--color-cli-text-dim)] mt-2 pt-2 border-t border-[var(--color-cli-border)]">
              15–30 minutes. Every time.
            </p>
          </div>
        </div>
        {/* MoltShell */}
        <div className="glass-card rounded-xl p-5 md:p-6 ring-1 ring-[var(--color-cli-accent)]/20">
          <p className="text-xs font-bold text-[var(--color-cli-accent)] mb-4">MOLTSHELL</p>
          <div className="flex flex-col items-center justify-center h-[calc(100%-2rem)] min-h-[180px] gap-4">
            <div className="w-full max-w-[200px] py-3 rounded-lg bg-[var(--color-cli-accent)] text-center text-sm font-bold text-black">
              Create Machine
            </div>
            <p className="text-xs text-[var(--color-cli-text-dim)]">
              30 seconds. Done.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</RevealSection>
```

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/pages/LandingPage.tsx
git commit -m "add Skip the Cloud Console contrast section"
```

---

## Task 5: Rewrite `AgentBar.tsx` as "Bring Your Own Tools"

**Files:**
- Modify: `app/src/components/landing/AgentBar.tsx`

**Step 1: Update heading, data, and copy**

Replace the full agents array and section copy:

```tsx
import { Terminal } from 'lucide-react';

const tools = [
  { name: 'Claude Code', command: 'npm i -g @anthropic-ai/claude-code' },
  { name: 'Aider', command: 'pip install aider-chat' },
  { name: 'Codex CLI', command: 'npx @openai/codex' },
  { name: 'Docker', command: 'apt install docker.io' },
  { name: 'Any CLI', command: 'It\'s your machine.', icon: Terminal },
];
```

Update the section heading text:
- `WORKS WITH ANY AGENT` → `BRING YOUR OWN TOOLS`
- `MoltShell is infrastructure. Bring your own agent.` → `MoltShell is infrastructure. Install anything.`

Replace `agents` variable references with `tools` (in the `.map()` call).

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/components/landing/AgentBar.tsx
git commit -m "reframe AgentBar as Bring Your Own Tools with Docker"
```

---

## Task 6: Rewrite `FeatureGrid.tsx` with new grouping

**Files:**
- Modify: `app/src/components/landing/FeatureGrid.tsx`

**Step 1: Update feature data and groups**

Replace the features array with new grouping:

```typescript
const features: Feature[] = [
  // YOUR MACHINE
  { icon: Server, title: 'Dedicated VM', description: 'Not a container. Your own Linux machine with full root access.', group: 'YOUR MACHINE' },
  { icon: RefreshCw, title: 'Persistent sessions', description: 'tmux-backed. Close browser, reopen — everything\'s still running.', group: 'YOUR MACHINE' },
  { icon: Globe, title: 'Port forwarding', description: 'Preview web apps running in your VM. Copy URL, open in new tab.', group: 'YOUR MACHINE' },
  // YOUR TERMINAL
  { icon: Columns2, title: 'Split panes', description: 'Horizontal and vertical splits, unlimited depth. Drag to resize.', group: 'YOUR TERMINAL' },
  { icon: Mic, title: 'Voice input', description: 'Real-time speech-to-text. Edit before sending.', group: 'YOUR TERMINAL' },
  { icon: Keyboard, title: 'Special key bar', description: 'Esc, Ctrl, Alt, Tab, arrows — one tap away.', group: 'YOUR TERMINAL' },
  // SMART MANAGEMENT
  { icon: Zap, title: 'Auto-suspend', description: 'VM hibernates when idle. Pay pennies instead of dollars.', group: 'SMART MANAGEMENT' },
  { icon: Smartphone, title: 'Manage from anywhere', description: 'Phone, tablet, or browser. Connect, disconnect, restart.', group: 'SMART MANAGEMENT' },
];
```

Update the `groups` array:
```typescript
const groups = ['YOUR MACHINE', 'YOUR TERMINAL', 'SMART MANAGEMENT'];
```

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/components/landing/FeatureGrid.tsx
git commit -m "regroup features as Your Machine / Terminal / Smart Management"
```

---

## Task 7: Rewrite `ComparisonTable.tsx` with new competitors

**Files:**
- Modify: `app/src/components/landing/ComparisonTable.tsx`

**Step 1: Replace competitors and rows**

New competitors (drop Omnara, add Always-on VPS):

```typescript
const competitors = [
  { key: 'moltshell'  as const, label: 'MoltShell',    highlight: true },
  { key: 'vps'        as const, label: 'Always-on VPS', highlight: false },
  { key: 'codespaces' as const, label: 'Codespaces',    highlight: false },
  { key: 'diy'        as const, label: 'DIY (Termux)',   highlight: false },
];
```

New rows (focused on infra positioning):

```typescript
const rows: Row[] = [
  { feature: 'Setup time',          moltshell: '30 sec',      vps: '15–30 min',   codespaces: '2 min',           diy: 'Hours' },
  { feature: 'Idle cost',           moltshell: 'Auto-suspend', vps: '$5–20/mo',    codespaces: '$0 (destroyed)',  diy: '$5–20/mo' },
  { feature: 'State on close',      moltshell: 'Preserved',   vps: 'Running',      codespaces: 'Lost',           diy: 'Running' },
  { feature: 'Resume time',         moltshell: '30 sec',      vps: 'Already on',   codespaces: 'Cold start',     diy: 'Already on' },
  { feature: 'Full root access',    moltshell: 'yes',         vps: 'yes',          codespaces: 'no',             diy: 'yes' },
  { feature: 'Mobile terminal',     moltshell: 'yes',         vps: 'no',           codespaces: 'no',             diy: 'partial' },
  { feature: 'Split panes',         moltshell: 'yes',         vps: 'no',           codespaces: 'yes',            diy: 'partial' },
  { feature: 'Voice input',         moltshell: 'yes',         vps: 'no',           codespaces: 'no',             diy: 'no' },
];
```

Update the `Row` interface to match new competitor keys:
```typescript
interface Row {
  feature: string;
  moltshell: CellValue;
  vps: CellValue;
  codespaces: CellValue;
  diy: CellValue;
}
```

Update the section heading from `HOW WE COMPARE` to `WHAT YOU'RE PAYING FOR TODAY`.

**Step 2: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 3: Commit**

```bash
git add app/src/components/landing/ComparisonTable.tsx
git commit -m "rewrite comparison table with infra-focused competitors"
```

---

## Task 8: Update final CTA section and footer

**Files:**
- Modify: `app/src/pages/LandingPage.tsx`

**Step 1: Update CTA copy**

In the `{/* 6. Final CTA */}` section:
- H2: `Ship from anywhere.` → `Stop paying for idle compute.`
- P: `Your phone is now a development machine.` → `Your machine is ready when you are.`
- CTA button: `GET STARTED` → `GET STARTED FREE`
- Staging fallback text: `Enter your staging token above to get started.` → `Enter your staging token at the top to get started.`

**Step 2: Update footer**

Replace footer span with the `~$` logo mark:
```tsx
<footer className="border-t border-[var(--color-cli-border)] px-6 py-5 flex justify-center">
  <span className="text-sm text-[var(--color-cli-text-dim)]">
    <span className="text-[var(--color-cli-accent)]">~$</span> MoltShell
  </span>
</footer>
```

**Step 3: Verify build**

Run: `cd app && npx tsc -b --noEmit`

**Step 4: Commit**

```bash
git add app/src/pages/LandingPage.tsx
git commit -m "update CTA copy and footer with new branding"
```

---

## Task 9: Push, open PR, verify staging

**Step 1: Create feature branch and push**

```bash
cd app
git checkout -b landing-page-redesign
git push -u origin landing-page-redesign
```

**Step 2: Open PR**

```bash
gh pr create --title "Redesign landing page for infrastructure positioning" --body "$(cat <<'EOF'
## Summary
- Repositions MoltShell from 'run AI agents from your phone' to 'self-managing cloud machines for developers'
- New hero tagline: 'Your cloud machine. Starts when you need it. Stops when you don't.'
- New sections: How It Works (lifecycle), Skip the Cloud Console (contrast)
- Agent bar reframed as 'Bring Your Own Tools' (includes Docker)
- Comparison table: MoltShell vs Always-on VPS vs Codespaces vs DIY
- Feature grid regrouped: Your Machine / Your Terminal / Smart Management
- New brand assets: ~$ logo, OG image, PWA icons, favicon
- Updated meta tags (title, description, OG image, favicon)
- CTA: 'Get Started Free'

## Test plan
- [ ] Staging pipeline passes (typecheck + Playwright)
- [ ] Landing page loads with new copy
- [ ] All sections render (How It Works, Skip the Console, Tools, Features, Comparison, CTA)
- [ ] OG image shows correctly in social share preview
- [ ] Mobile layout looks correct
- [ ] Auth flow still works (staging token login)
EOF
)"
```

**Step 3: Wait for staging pipeline**

```bash
gh run list --branch landing-page-redesign -L 1
gh run watch <RUN_ID>
```

**Step 4: If staging fails, read logs and fix**

```bash
gh run view <RUN_ID> --json jobs -q '.jobs[] | .databaseId'
gh run view --log --job=<JOB_ID> -R MoltShell/app 2>&1 | tail -100
```

**Step 5: Visual verification on staging**

Open staging URL: `https://sandbox-launcher-staging.terui.workers.dev?token=00ec231d10e9139099372a37f6dc662b`

Use Playwright MCP browser to verify:
1. `browser_navigate` → staging login URL
2. `browser_snapshot` → verify landing page loads with new copy
3. `browser_take_screenshot` → capture for user review
4. Check: hero has `~$ MoltShell` and new tagline
5. Check: How It Works section visible
6. Check: Skip the Cloud Console section visible
7. Check: comparison table has VPS column (not Omnara)
8. Check: CTA says "GET STARTED FREE"
9. Click login → verify dashboard still works
10. Open terminal → verify terminal still connects

**Step 6: Report to user with PR link, staging URL, and screenshots**

---

## Section Order Reference

The final landing page scroll order:

1. **Hero** — `~$ MoltShell` + tagline + CTA
2. **How It Works** — 3-step lifecycle cards + small demo video
3. **Skip the Cloud Console** — old way (8 checkboxes) vs MoltShell (1 button)
4. **Bring Your Own Tools** — Claude Code, Aider, Codex, Docker, Any CLI
5. **Feature Grid** — Your Machine / Your Terminal / Smart Management
6. **Comparison Table** — MoltShell vs VPS vs Codespaces vs DIY
7. **Final CTA** — "Stop paying for idle compute."
8. **Footer** — `~$ MoltShell`
