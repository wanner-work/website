import type CareerPlace from '@/interfaces/career/CareerPlace'

const places: CareerPlace[] = [
  {
    id: 'clavis',
    name: 'clavis IT ag',
    href: 'https://www.clavisit.com/',
    period: '2017–2026',
    from: 2017.58,
    to: 2026.5,
    summary:
      'Nine years of enterprise web: portals, platforms and applications for Swiss companies and public institutions. Along the way I wrote a lot of developer tooling and made the way we build software better and faster, in the end leading frontend engineering and the tech leads.',
    stages: [
      {
        id: 'developer',
        name: 'Software Developer',
        period: '2017–2021',
        from: 2017.58,
        to: 2021.58
      },
      {
        id: 'frontend',
        name: 'Frontend Developer',
        period: '2021–2023',
        from: 2021.58,
        to: 2023.25
      },
      {
        id: 'tech-lead',
        name: 'Tech Lead Frontend Engineering',
        period: '2023–2026',
        from: 2023.25,
        to: 2025.83
      },
      {
        id: 'enablement',
        name: 'Lead Business Enablement',
        period: '2025–2026',
        from: 2025.83,
        to: 2026.5
      }
    ]
  },
  {
    id: 'sbt',
    name: 'Seminar für biblische Theologie',
    href: 'https://sbt.education/',
    period: 'Since 2026',
    from: 2026.67,
    to: 2027,
    summary:
      'Studying theology, and working in the seminary’s IT at the same time: I renew and optimise its infrastructure.',
    project: {
      slug: 'hub',
      before: 'I also build',
      after: ', the platform students and staff start their day on.'
    }
  }
]

const CAREER = {
  // The timeline runs from the start of the first year to the end of the
  // last one.
  start: 2017,
  end: 2027,
  places
}

export default CAREER
