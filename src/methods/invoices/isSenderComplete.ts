import type Settings from '@/types/invoices/Settings'

// Whether invoices can be issued: the QR-bill needs these fields.
export default function isSenderComplete(settings: Settings) {
  return Boolean(
    settings.name && settings.postalCode && settings.city && settings.iban
  )
}
