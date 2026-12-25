interface Props {
  label: string
  value: string
  hint?: string
}

// A key figure of the report: a label and a number, no frame.
export default function ReportStat({ label, value, hint }: Props) {
  return (
    <div className="flex animate-enter flex-col gap-2">
      <p className="font-mono text-meta text-faint">{label}</p>
      <p className="text-statement font-medium tabular-nums">{value}</p>
      {hint && <p className="text-xs text-faint">{hint}</p>}
    </div>
  )
}
