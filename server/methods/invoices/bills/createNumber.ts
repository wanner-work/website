import { like } from 'drizzle-orm'
import { bills } from '../../../database/schema'
import type Executor from '../../../types/Executor'

// The next number of the year of the invoice date: "2027-001". Call it with
// the settings row locked.
export default async function createNumber(executor: Executor, day: string) {
  const year = day.slice(0, 4)
  const rows = await executor
    .select({ number: bills.number })
    .from(bills)
    .where(like(bills.number, `${year}-%`))
  const last = Math.max(0, ...rows.map((row) => Number(row.number!.slice(5))))

  return `${year}-${String(last + 1).padStart(3, '0')}`
}
