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
        width: 2880,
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
        width: 1440,
        height: 2622,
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
          width: 2880,
          height: 1800,
          alt: 'The timetable mini app with the week view of a class.'
        },
        {
          src: '/projects/hub/meals.webp',
          width: 2880,
          height: 1800,
          alt: 'Meal registration: breakfast, lunch and dinner for the week.'
        },
        {
          src: '/projects/hub/chat.webp',
          width: 2880,
          height: 1800,
          alt: 'The Hub AI chat listing the upcoming lessons with a reading note.'
        }
      ],
      social: '/og/hub.png'
    }
  },
  {
    slug: 'notion',
    name: 'Notion for React',
    year: 2026,
    kind: 'React library',
    summary:
      'A TypeScript library for fetching Notion pages and databases and rendering them with your own React components.',
    description: [
      'With @wanner.work/notion, writers can edit an article in Notion while developers control how it looks on the website.',
      'A single query loads the page title, properties and nested blocks. For a blog index, the same API can filter a Notion database for published posts and sort them by date.',
      'Paragraphs and headings render out of the box. You can map a quote to a pull quote or an image to a cover component, using the same components the rest of the site uses.'
    ],
    highlights: [
      'Page properties and nested blocks in one call',
      'Database filters and sorting',
      'Custom React components per block type',
      'Server rendering and static builds',
      'Open source under the MIT licence'
    ],
    stack: ['TypeScript', 'React', 'Notion API'],
    internal: false,
    links: [
      { label: 'notion.wanner.work', href: 'https://notion.wanner.work/' },
      {
        label: 'npm',
        href: 'https://www.npmjs.com/package/@wanner.work/notion'
      },
      { label: 'Source', href: 'https://github.com/wanner-work/notion' }
    ],
    images: {
      cover: {
        src: '/projects/notion/desktop.webp',
        width: 2880,
        height: 1800,
        alt: '“Write in Notion. Ship in React.” A Notion article alongside its published version.'
      },
      mobile: {
        src: '/projects/notion/mobile.webp',
        width: 780,
        height: 1688,
        alt: 'The library homepage on a phone with the install command and article preview.'
      },
      page: {
        src: '/projects/notion/full.webp',
        width: 1440,
        height: 1676,
        alt: 'The full homepage with React code and a preview of the article it renders.'
      },
      gallery: [
        {
          src: '/projects/notion/docs.webp',
          width: 2880,
          height: 1800,
          alt: 'The quick start guide to installing the package and connecting a Notion page.'
        },
        {
          src: '/projects/notion/custom.webp',
          width: 2880,
          height: 1800,
          alt: 'The documentation showing how to render a quote with a custom React component.'
        }
      ],
      social: '/og/notion.png'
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
        alt: 'The Rotion website with the headline “Notion, without the jumping around.”'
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
        height: 4558,
        alt: 'The full Rotion website from top to bottom.'
      },
      gallery: [
        {
          src: '/projects/rotion/app-1.webp',
          width: 2880,
          height: 1800,
          alt: 'Rotion showing a page with a sidebar, tabs and an inline task database.'
        },
        {
          src: '/projects/rotion/app-2.webp',
          width: 2880,
          height: 1800,
          alt: 'A task database in Rotion with status, owner and due date.'
        }
      ],
      social: '/og/rotion.png'
    }
  },
  {
    slug: 'wanner-work',
    name: 'wanner.work',
    year: 2026,
    kind: 'Portfolio and apps',
    summary:
      'This website, and the admin behind it: a home for small apps, starting with time tracking for clients and projects.',
    description: [
      'wanner.work is the portfolio you are looking at. The hero is a construction drawing of the logo: every corner can be dragged, and a cursor tidies up after you.',
      'Behind the same domain sits an admin built as a set of mini apps. Every app has its own entry, routes, API and Postgres schema, and they all share the sign-in, the look and one API. The overview, the header and the MCP tools pick up a new app from its entry.',
      'The first app is Worktime: a timer, manual entries, reports per week, month or year and a PDF report for every client. Time is rounded and split at midnight, overlaps are flagged, and agents can start timers or log time through MCP.'
    ],
    highlights: [
      'Interactive construction drawing of the logo',
      'Admin as a home for mini apps',
      'Time tracking with timer, reports and PDF',
      'Accounts with passkeys and API keys',
      'MCP tools for every app',
      'One calm look, light and dark'
    ],
    stack: ['React', 'TanStack Router', 'Nitro', 'oRPC', 'PostgreSQL'],
    internal: false,
    links: [{ label: 'wanner.work', href: 'https://wanner.work/' }],
    images: {
      cover: {
        src: '/projects/wanner-work/dashboard.webp',
        width: 2880,
        height: 1800,
        alt: 'The Worktime dashboard: hours this week, a running timer, the week as a bar chart and the distribution across projects.'
      },
      mobile: {
        src: '/projects/wanner-work/mobile.webp',
        width: 780,
        height: 1688,
        alt: 'The Worktime dashboard on a phone with the running timer.'
      },
      page: {
        src: '/projects/wanner-work/entries-full.webp',
        width: 1440,
        height: 3165,
        alt: 'A full week of time entries, grouped by day, with project, description, person and duration.'
      },
      gallery: [
        {
          src: '/projects/wanner-work/website.webp',
          width: 2880,
          height: 1800,
          alt: 'The home page of wanner.work with the construction drawing of the logo.'
        },
        {
          src: '/projects/wanner-work/project.webp',
          width: 2880,
          height: 1800,
          alt: 'A project page on wanner.work: title, summary, facts and the cover screenshot.'
        },
        {
          src: '/projects/wanner-work/apps.webp',
          width: 2880,
          height: 1800,
          alt: 'The admin overview: every app as a card with a live preview of its data.'
        },
        {
          src: '/projects/wanner-work/reports.webp',
          width: 2880,
          height: 1800,
          alt: 'Worktime reports for the year: total hours, entries, working days and the hours per month.'
        },
        {
          src: '/projects/wanner-work/breakdown.webp',
          width: 2880,
          height: 1800,
          alt: 'The hours of a month by day, by project and by client.'
        },
        {
          src: '/projects/wanner-work/projects.webp',
          width: 2880,
          height: 1800,
          alt: 'Clients and their projects, each with its colour and the hours tracked.'
        },
        {
          src: '/projects/wanner-work/users.webp',
          width: 2880,
          height: 1800,
          alt: 'The Users app: the accounts of the admin and which apps they can open.'
        }
      ],
      social: '/og/wanner-work.png'
    }
  },
  {
    slug: 'rules',
    name: 'Rules',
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
        alt: 'The Rules website: “Agents write a lot of code. Keep it in shape.”'
      },
      mobile: {
        src: '/projects/rules/mobile.webp',
        width: 1170,
        height: 2532,
        alt: 'The Rules website on a phone.'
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
          src: '/projects/feg-gossau/sermons.webp',
          width: 2880,
          height: 1800,
          alt: 'The sermons page: the latest sermon on top, older ones below, each with its generated thumbnail.'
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
