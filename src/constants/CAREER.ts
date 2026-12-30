import type CareerPlace from '@/interfaces/career/CareerPlace'

const clavis: CareerPlace = {
  id: 'clavis',
  name: 'clavis IT ag',
  href: 'https://www.clavisit.com/',
  period: '2017–2026',
  from: 2017.58,
  to: 2026.5,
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
}

const seminary: CareerPlace = {
  id: 'seminary',
  name: 'Seminar für biblische Theologie',
  href: 'https://sbt.education/',
  period: 'Since 2026',
  from: 2026.67,
  to: 2027,
  stages: []
}

const CAREER = {
  clavis,
  seminary,
  // Where the seminary stands, above Lake Thun.
  place: 'Beatenberg',
  coordinates: '46.70° N 7.79° E'
}

export default CAREER
