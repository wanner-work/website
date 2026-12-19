// The periods of the overview chart and the report: label, bar size and how
// the bars are labelled.
const RANGES = {
  day: { label: 'Tag', bucket: 'hour', tick: 'HH', current: 'Heute' },
  week: { label: 'Woche', bucket: 'day', tick: 'EEE', current: 'Diese Woche' },
  month: { label: 'Monat', bucket: 'day', tick: 'd', current: 'Dieser Monat' },
  year: { label: 'Jahr', bucket: 'month', tick: 'MMM', current: 'Dieses Jahr' }
}

export default RANGES
