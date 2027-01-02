import type findBills from '../../methods/invoices/bills/findBills'

type Bill = Awaited<ReturnType<typeof findBills>>[number]

export type { Bill as default }
