// What an agent needs to know about the Invoices tools (invoices_*).
const MCP = {
  instructions: [
    'Invoices: invoices and repayments of expenses in CHF, as PDF with a Swiss QR-bill. Data model: client → invoices (bills) → lines (positions). Time entries are not linked, and there is no VAT.',
    'To write an invoice: find the client with clients_list (its address needs postal code and city), create a draft with invoices_bills_create, show it to the user, issue it with invoices_bills_status (status "open") once they agree, then get the file with invoices_bills_pdf. Nothing is sent by e-mail.',
    'To get back money paid in advance, use kind "expenses" with one line per payment and its year or period in `period`. Invoice texts are in German (Swiss spelling, no "ß") unless the user asks otherwise. Prices are francs, not centimes.',
    'Only drafts can be edited or deleted. Never invent addresses, amounts or an IBAN.'
  ]
}

export default MCP
