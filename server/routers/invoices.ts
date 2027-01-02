import guardApp from '../methods/users/guardApp'
import createBill from '../procedures/invoices/bills/create'
import duplicateBill from '../procedures/invoices/bills/duplicate'
import getBill from '../procedures/invoices/bills/get'
import listBills from '../procedures/invoices/bills/list'
import billPdf from '../procedures/invoices/bills/pdf'
import removeBill from '../procedures/invoices/bills/remove'
import setBillStatus from '../procedures/invoices/bills/status'
import updateBill from '../procedures/invoices/bills/update'
import getSettings from '../procedures/invoices/settings/get'
import updateSettings from '../procedures/invoices/settings/update'

// The procedures of Invoices, under `invoices` in the router: served over RPC
// as `client.invoices.*` and to agents as MCP tools named `invoices_*`.
const invoices = guardApp('invoices').router({
  bills: {
    list: listBills,
    get: getBill,
    create: createBill,
    update: updateBill,
    remove: removeBill,
    duplicate: duplicateBill,
    status: setBillStatus,
    pdf: billPdf
  },
  settings: {
    get: getSettings,
    update: updateSettings
  }
})

export default invoices
