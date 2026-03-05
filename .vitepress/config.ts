import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'MoltShell Docs',
  description: 'Documentation for MoltShell - a browser-based terminal with per-user Linux VMs',

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: 'Docs', link: '/getting-started/what-is-moltshell' },
      { text: 'MoltShell', link: 'https://moltshell.sh' },
      { text: 'GitHub', link: 'https://github.com/MoltShell' },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'What is MoltShell?', link: '/getting-started/what-is-moltshell' },
          { text: 'Quickstart', link: '/getting-started/quickstart' },
          { text: 'Your VM', link: '/getting-started/your-vm' },
        ],
      },
      {
        text: 'Features',
        items: [
          { text: 'Split Panes', link: '/features/split-panes' },
          { text: 'Session Persistence', link: '/features/session-persistence' },
          { text: 'Port Forwarding', link: '/features/port-forwarding' },
          { text: 'Voice Input', link: '/features/voice-input' },
          { text: 'Mobile Terminal', link: '/features/mobile-terminal' },
          { text: 'Auto-Suspend & Resume', link: '/features/auto-suspend-resume' },
        ],
      },
      {
        text: 'Guides',
        items: [
          { text: 'Install AI Tools', link: '/guides/install-ai-tools' },
          { text: 'Run Web Apps', link: '/guides/run-web-apps' },
          { text: 'Switch Devices', link: '/guides/switch-devices' },
          { text: 'Use sudo', link: '/guides/use-sudo' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Keyboard Shortcuts', link: '/reference/keyboard-shortcuts' },
          { text: 'Quick Commands', link: '/reference/quick-commands' },
          { text: 'VM Environment', link: '/reference/vm-environment' },
          { text: 'Limits & Specs', link: '/reference/limits-and-specs' },
        ],
      },
      {
        text: 'FAQ',
        link: '/faq',
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/MoltShell' },
    ],

    search: {
      provider: 'local',
    },

    footer: {
      message: 'MoltShell - Your Linux VM in the browser.',
    },
  },
})
