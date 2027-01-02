import { and, asc, desc, eq, inArray, type SQL } from 'drizzle-orm'
import getLineTotal from '@/methods/invoices/amounts/getLineTotal'
import getTotal from '@/methods/invoices/amounts/getTotal'
import addDays from '@/methods/invoices/days/addDays'
import getToday from '@/methods/invoices/days/getToday'
import type BillStatus from '@/types/invoices/BillStatus'
import { bills, clients, positions, projects } from '../../../database/schema'
import type Executor from '../../../types/Executor'

interface Options {
  ids?: string[]
  status?: BillStatus
}

// Invoices with their lines and totals, newest first. A draft shows the
// current address of its client, an issued invoice the frozen one.
export default async function findBills(
  executor: Executor,
  options: Options = {}
) {
  const conditions: SQL[] = []

  if (options.ids) {
    conditions.push(inArray(bills.id, options.ids))
  }

  if (options.status) {
    conditions.push(eq(bills.status, options.status))
  }

  const rows = await executor
    .select({
      bill: bills,
      client: clients,
      project: { id: projects.id, name: projects.name }
    })
    .from(bills)
    .innerJoin(clients, eq(clients.id, bills.clientId))
    .leftJoin(projects, eq(projects.id, bills.projectId))
    .where(and(...conditions))
    .orderBy(desc(bills.issuedOn), desc(bills.createdAt))

  if (rows.length === 0) {
    return []
  }

  const lines = Map.groupBy(
    await executor
      .select()
      .from(positions)
      .where(
        inArray(
          positions.billId,
          rows.map((row) => row.bill.id)
        )
      )
      .orderBy(asc(positions.rank)),
    (line) => line.billId
  )
  const today = getToday()

  return rows.map(({ bill, client, project }) => {
    const items = (lines.get(bill.id) ?? []).map((line) => {
      const unitPrice = line.unitPrice / 100

      return {
        id: line.id,
        period: line.period,
        description: line.description,
        quantity: line.quantity,
        unit: line.unit,
        unitPrice,
        total: getLineTotal(line.quantity, unitPrice)
      }
    })
    const dueOn = addDays(bill.issuedOn, bill.dueDays)

    return {
      ...bill,
      project,
      recipient: bill.recipient ?? {
        name: client.name,
        street: client.street,
        houseNumber: client.houseNumber,
        postalCode: client.postalCode,
        city: client.city,
        country: client.country
      },
      dueOn,
      overdue: bill.status === 'open' && dueOn < today,
      positions: items,
      total: getTotal(items)
    }
  })
}
