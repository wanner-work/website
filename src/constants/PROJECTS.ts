import type Project from '@/interfaces/projects/Project'

const items: Project[] = [
  {
    slug: 'hub',
    name: 'Hub',
    year: 2026,
    kind: 'Internal platform',
    summary:
      'The internal platform for students and staff of a theological seminary: timetable, meals, people and an AI assistant in one place.',
    description: [
      'Hub is where the day starts for everyone at the Seminar für biblische Theologie in Beatenberg. One sign-in with the seminary account opens the timetable, the current prayer request, meal registration and every other tool the school uses.',
      'It is built as a set of mini apps on one platform: a timetable with weekly imports, meal registration with recurring weekly patterns, a people directory and org chart, and Nexus, which prepares changes to groups and roles in Keycloak as reviewable drafts. Access to each app follows its own roles.',
      'An AI chat knows the Hub: it answers questions about the timetable or the wiki and can register meals on request, with a confirmation step before anything changes. The same tools are available to other agents through an MCP endpoint.'
    ],
    highlights: [
      'Single sign-on with Keycloak, roles per mini app',
      'Timetable with weekly import and export',
      'Meal registration with recurring weekly patterns',
      'Groups and roles managed as reviewable drafts',
      'AI chat that can act, with confirmations',
      'MCP endpoint for agents'
    ],
    stack: ['React', 'Nitro', 'oRPC', 'PostgreSQL'],
    internal: true,
    links: [],
    images: {
      cover: {
        src: '/projects/hub/dashboard.webp',
        width: 2850,
        height: 1800,
        alt: 'The Hub dashboard: a greeting, the current prayer request, today’s overview and the list of apps.'
      },
      mobile: {
        src: '/projects/hub/mobile.webp',
        width: 780,
        height: 1688,
        alt: 'The Hub dashboard on a phone.'
      },
      page: {
        src: '/projects/hub/desktop-full.webp',
        width: 1425,
        height: 2778,
        alt: 'The full Hub dashboard from top to bottom: prayer request, overview, apps and the weekly timetable.'
      },
      gallery: [
        {
          src: '/projects/hub/login.webp',
          width: 2880,
          height: 1800,
          alt: 'The Hub sign-in page with a line drawing of the Eiger, Mönch and Jungfrau.'
        },
        {
          src: '/projects/hub/timetable.webp',
          width: 2850,
          height: 1800,
          alt: 'The timetable mini app with the week view of a class.'
        },
        {
          src: '/projects/hub/meals.webp',
          width: 2850,
          height: 1800,
          alt: 'Meal registration: breakfast, lunch and dinner for the week.'
        },
        {
          src: '/projects/hub/org-chart.webp',
          width: 2850,
          height: 1800,
          alt: 'The org chart of the seminary.'
        },
        {
          src: '/projects/hub/chat.webp',
          width: 2880,
          height: 1800,
          alt: 'The AI chat of the Hub, ready for a question.'
        }
      ],
      social: '/og/hub.png'
    }
  },
  {
    slug: 'rotion',
    name: 'Rotion',
    year: 2026,
    kind: 'macOS app',
    summary: 'A fast, keyboard-first Notion client for macOS, written in Rust.',
    description: [
      'Rotion is a native macOS app for working in a Notion workspace. It is written in Rust, opens instantly and never makes you wait for a page to settle.',
      'It is built for the keyboard: tabs, multiple windows and a shortcut for everything. An offline cache keeps recent pages at hand without a connection, and signed over-the-air updates keep the app current.',
      'Rotion is open source and not affiliated with Notion Labs.'
    ],
    highlights: [
      'Native app, written in Rust',
      'Tabs and multiple windows',
      'Keyboard-first navigation',
      'Offline cache for recent pages',
      'Signed over-the-air updates',
      'Open source'
    ],
    stack: ['Rust', 'macOS'],
    internal: false,
    links: [
      { label: 'rotion.wanner.work', href: 'https://rotion.wanner.work/' },
      { label: 'Source', href: 'https://github.com/wanner-work/rotion' }
    ],
    images: {
      cover: {
        src: '/projects/rotion/desktop.webp',
        width: 2880,
        height: 1800,
        alt: 'The Rotion website with the headline “Your Notion workspace, without the jumping around.”'
      },
      mobile: {
        src: '/projects/rotion/mobile.webp',
        width: 1170,
        height: 2532,
        alt: 'The Rotion website on a phone.'
      },
      page: {
        src: '/projects/rotion/desktop-full.webp',
        width: 1440,
        height: 4996,
        alt: 'The full Rotion website from top to bottom.'
      },
      gallery: [
        {
          src: '/projects/rotion/app-1.webp',
          width: 2880,
          height: 1800,
          alt: 'Rotion showing a page with a sidebar, tabs and a checklist.'
        },
        {
          src: '/projects/rotion/app-2.webp',
          width: 2880,
          height: 1800,
          alt: 'Another page open in Rotion.'
        },
        {
          src: '/projects/rotion/app-3.webp',
          width: 2880,
          height: 1800,
          alt: 'Rotion with a third page open.'
        }
      ],
      social: '/og/rotion.png'
    }
  },
  {
    slug: 'rules',
    name: 'wanner.work/rules',
    year: 2026,
    kind: 'Developer tooling',
    summary:
      'Lint rules, formatter defaults and one codestyle that keep agent-written code in shape.',
    description: [
      'Agents write a lot of code. Without rules, every prompt invents a new place and a new pattern, and a few days later nobody knows where anything lives.',
      'The rules draw the lines: @wanner.work/oxlint-rules adds 28 lint rules for structure and conventions, @wanner.work/oxfmt-rules sets the formatting, and a CODESTYLE.md tells humans and agents how the code is meant to look.',
      'This website is built with them.'
    ],
    highlights: [
      '28 lint rules for oxlint',
      'Formatter defaults for oxfmt',
      'One CODESTYLE.md for humans and agents',
      'Errors that explain the fix'
    ],
    stack: ['TypeScript', 'oxlint', 'oxfmt'],
    internal: false,
    links: [
      { label: 'rules.wanner.work', href: 'https://rules.wanner.work/' },
      { label: 'Source', href: 'https://github.com/wanner-work/rules' }
    ],
    images: {
      cover: {
        src: '/projects/rules/desktop.webp',
        width: 2880,
        height: 1800,
        alt: 'The wanner.work/rules website: “Agents write a lot of code. Keep it in shape.”'
      },
      mobile: {
        src: '/projects/rules/mobile.webp',
        width: 1170,
        height: 2532,
        alt: 'The wanner.work/rules website on a phone.'
      },
      page: {
        src: '/projects/rules/desktop-full.webp',
        width: 1440,
        height: 5000,
        alt: 'The full wanner.work/rules website from top to bottom.'
      },
      gallery: [
        {
          src: '/projects/rules/desktop-2.webp',
          width: 2880,
          height: 1800,
          alt: 'A section of the wanner.work/rules website.'
        }
      ],
      social: '/og/rules.png'
    }
  },
  {
    slug: 'feg-gossau',
    name: 'FEG Gossau',
    year: 2025,
    kind: 'Platform',
    summary:
      'Website and platform for a church: pages, sermons and YouTube livestreams, all run from one CMS.',
    description: [
      'FEG Gossau is a church in Switzerland. What looks like a website is the platform the team runs its week on, built with Payload CMS and Next.js and a custom design.',
      'The CMS is connected to the church’s YouTube channel. The team schedules livestreams, edits titles and descriptions and generates thumbnails right in the admin: the text comes from the title, the background from an Unsplash search, and the result is uploaded to YouTube. Finished sermons appear on the site by themselves.',
      'Pages can also be drafted by AI agents through a built-in MCP server, and the contact form keeps spam out with its own protection, without third-party services or captchas.'
    ],
    highlights: [
      'Livestreams scheduled from the CMS',
      'Thumbnail generator with Unsplash backgrounds',
      'Titles and descriptions synced with YouTube',
      'Sermons published to the site automatically',
      'MCP server for drafting pages with AI agents',
      'Contact form with its own spam protection'
    ],
    stack: ['Next.js', 'Payload CMS', 'YouTube API'],
    internal: false,
    links: [{ label: 'feg-gossau.ch', href: 'https://www.feg-gossau.ch/' }],
    images: {
      cover: {
        src: '/projects/feg-gossau/desktop.webp',
        width: 2880,
        height: 1800,
        alt: 'The FEG Gossau website with the headline “Willkommen”.'
      },
      mobile: {
        src: '/projects/feg-gossau/mobile.webp',
        width: 1170,
        height: 2532,
        alt: 'The FEG Gossau website on a phone.'
      },
      page: {
        src: '/projects/feg-gossau/desktop-full.webp',
        width: 1440,
        height: 3029,
        alt: 'The full FEG Gossau home page from top to bottom.'
      },
      gallery: [
        {
          src: '/projects/feg-gossau/admin-videos.webp',
          width: 2850,
          height: 1800,
          alt: 'The YouTube area in the FEG Gossau admin: recent sermons with their generated thumbnails.'
        },
        {
          src: '/projects/feg-gossau/admin-thumbnail.webp',
          width: 2850,
          height: 1800,
          alt: 'Editing a sermon in the admin: title, description and thumbnail text, with the current thumbnail.'
        },
        {
          src: '/projects/feg-gossau/desktop-2.webp',
          width: 2880,
          height: 1800,
          alt: 'A section of the FEG Gossau website.'
        }
      ],
      social: '/og/feg-gossau.png'
    }
  }
]

const PROJECTS = {
  items
}

export default PROJECTS
