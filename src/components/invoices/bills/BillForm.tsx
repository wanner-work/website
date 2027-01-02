import { Link, useNavigate } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import Figure from '@/components/admin/figure/Figure'
import Button from '@/components/admin/ui/Button'
import Field from '@/components/admin/ui/Field'
import Input from '@/components/admin/ui/Input'
import PageHeader from '@/components/admin/ui/PageHeader'
import Section from '@/components/admin/ui/Section'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import Segmented from '@/components/admin/ui/Segmented'
import Select from '@/components/admin/ui/select/Select'
import Textarea from '@/components/admin/ui/Textarea'
import InfoTip from '@/components/admin/ui/tooltip/InfoTip'
import ManageLink from '@/components/clients/ManageLink'
import BILL from '@/constants/invoices/BILL'
import useToast from '@/hooks/admin/useToast'
import useBillMutations from '@/hooks/invoices/useBillMutations'
import isAddressComplete from '@/methods/clients/isAddressComplete'
import getTotal from '@/methods/invoices/amounts/getTotal'
import getToday from '@/methods/invoices/days/getToday'
import isSenderComplete from '@/methods/invoices/isSenderComplete'
import createPosition from '@/methods/invoices/positions/createPosition'
import parsePosition from '@/methods/invoices/positions/parsePosition'
import type ClientItem from '@/types/clients/ClientItem'
import type ProjectItem from '@/types/clients/ProjectItem'
import type Bill from '@/types/invoices/Bill'
import type BillKind from '@/types/invoices/BillKind'
import type Settings from '@/types/invoices/Settings'
import DeleteBill from './DeleteBill'
import PositionFields from './PositionFields'

interface Props {
  bill?: Bill
  settings: Settings
  clients: ClientItem[]
  projects: ProjectItem[]
}

// Writes a new invoice or changes a draft. Issuing saves it, gives it its
// number and downloads the PDF.
export default function BillForm({ bill, settings, clients, projects }: Props) {
  const navigate = useNavigate()
  const { notify } = useToast()
  const { create, update, status, pdf } = useBillMutations()
  // The draft behind the form, also when issuing failed after the first save.
  const saved = useRef(bill?.id)
  const [kind, setKind] = useState<BillKind>(bill?.kind ?? 'invoice')
  const [clientId, setClientId] = useState(bill?.clientId ?? '')
  const [projectId, setProjectId] = useState(bill?.projectId ?? '')
  const [title, setTitle] = useState(bill?.title ?? '')
  const [issuedOn, setIssuedOn] = useState(bill?.issuedOn ?? getToday())
  const [dueDays, setDueDays] = useState(
    String(bill?.dueDays ?? settings.dueDays)
  )
  const [text, setText] = useState(bill?.text ?? '')
  const [note, setNote] = useState(bill?.note ?? '')
  const [positions, setPositions] = useState(() =>
    bill
      ? bill.positions.map((position) =>
          createPosition({
            period: position.period,
            description: position.description,
            quantity: String(position.quantity),
            unit: position.unit,
            unitPrice: position.unitPrice.toFixed(2)
          })
        )
      : [createPosition()]
  )
  // Filled columns stay visible when the kind changes.
  const showPeriod =
    kind === 'expenses' || positions.some((position) => position.period)
  const [hadQuantity] = useState(() =>
    Boolean(
      bill?.positions.some(
        (position) => position.quantity !== 1 || position.unit
      )
    )
  )
  const showQuantity =
    kind === 'invoice' ||
    hadQuantity ||
    positions.some((position) => position.quantity !== '1' || position.unit)

  const lines = positions.map(parsePosition)
  const complete = lines.filter((line) => line !== null)
  const total = getTotal(complete)
  const days = /^\d{1,3}$/.test(dueDays) ? Number(dueDays) : null
  const valid =
    clientId !== '' &&
    title.trim() !== '' &&
    issuedOn !== '' &&
    days !== null &&
    days <= 365 &&
    complete.length === positions.length
  const ready = isSenderComplete(settings)
  const client = clients.find((item) => item.id === clientId)
  const reachable = !client || isAddressComplete(client)
  const saving = create.isPending || update.isPending
  const issuing = status.isPending || pdf.isPending
  const busy = saving || issuing

  const save = async () => {
    const input = {
      kind,
      clientId,
      projectId: projectId || null,
      title,
      text,
      note,
      issuedOn,
      dueDays: days!,
      positions: complete
    }
    const result = saved.current
      ? await update.mutateAsync({ id: saved.current, ...input })
      : await create.mutateAsync(input)

    saved.current = result.id

    return result
  }
  const open = (id: string) =>
    navigate({ to: '/admin/invoices/$id', params: { id }, replace: true })

  const saveDraft = async () => {
    const result = await save()

    notify({ tone: 'success', title: 'Entwurf gespeichert' })

    if (!bill) {
      await open(result.id)
    }
  }
  const issue = async () => {
    const { id } = await save()

    await status.mutateAsync({ id, status: 'open' })
    await open(id)
    await pdf.mutateAsync(id)
  }

  // What is archived stays selectable only where it is chosen already.
  const clientItems = clients
    .filter((item) => !item.archivedAt || item.id === bill?.clientId)
    .map((item) => ({ value: item.id, label: item.name }))
  const projectItems = projects
    .filter(
      (item) =>
        item.client.id === clientId &&
        (!item.archivedAt || item.id === bill?.projectId)
    )
    .map((item) => ({ value: item.id, label: item.name }))

  return (
    <>
      <form
        className="flex flex-col gap-10"
        onSubmit={(event) => {
          event.preventDefault()
          // Failed requests show their own toast.
          void issue().catch(() => undefined)
        }}
      >
        <PageHeader
          title={
            bill?.number
              ? `${BILL.headings[bill.kind]} ${bill.number}`
              : bill
                ? 'Entwurf'
                : 'Neue Rechnung'
          }
        >
          <Segmented
            label="Art"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'invoice', label: BILL.kinds.invoice },
              { value: 'expenses', label: BILL.kinds.expenses }
            ]}
          />
          <InfoTip label="Art">
            Mit «Auslagen» verlangst du Geld zurück, das du vorgeschossen hast,
            zum Beispiel eine Jahresgebühr für mehrere Jahre.
          </InfoTip>
        </PageHeader>

        <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
          <Field
            label="Kunde"
            htmlFor="bill-client"
            action={<ManageLink>Kunden verwalten</ManageLink>}
          >
            <Select
              id="bill-client"
              aria-label="Kunde"
              value={clientId}
              items={clientItems}
              placeholder="Kunde wählen"
              disabled={busy || clientItems.length === 0}
              onValueChange={(next) => {
                setClientId(next)
                setProjectId('')
              }}
            />
          </Field>
          <Field
            label="Projekt"
            htmlFor="bill-project"
            info={
              <InfoTip label="Projekt">
                Nur für deine Übersicht, steht nicht auf der Rechnung.
              </InfoTip>
            }
          >
            <Select
              id="bill-project"
              aria-label="Projekt"
              value={projectId}
              items={[{ value: '', label: 'Kein Projekt' }, ...projectItems]}
              disabled={busy || projectItems.length === 0}
              onValueChange={setProjectId}
            />
          </Field>
          <Field label="Titel" htmlFor="bill-title" className="md:col-span-2">
            <Input
              id="bill-title"
              value={title}
              disabled={busy}
              required
              placeholder={
                kind === 'expenses'
                  ? 'Hosting der Vereinswebsite'
                  : 'Gestaltung der Website'
              }
              onChange={(event) => setTitle(event.target.value)}
            />
          </Field>
          <Field label="Datum" htmlFor="bill-date">
            <Input
              id="bill-date"
              type="date"
              value={issuedOn}
              disabled={busy}
              required
              onChange={(event) => setIssuedOn(event.target.value)}
            />
          </Field>
          <Field label="Zahlbar innert Tagen" htmlFor="bill-days">
            <Input
              id="bill-days"
              inputMode="numeric"
              value={dueDays}
              disabled={busy}
              required
              onChange={(event) => setDueDays(event.target.value)}
            />
          </Field>
        </div>

        <Field
          label="Text"
          htmlFor="bill-text"
          info={<InfoTip label="Text">Steht über den Positionen.</InfoTip>}
        >
          <Textarea
            id="bill-text"
            value={text}
            disabled={busy}
            onChange={(event) => setText(event.target.value)}
          />
        </Field>

        <Section>
          <SectionHeader title="Positionen" />
          <PositionFields
            positions={positions}
            onChange={setPositions}
            showPeriod={showPeriod}
            showQuantity={showQuantity}
            disabled={busy}
          />
          <div className="mt-8 flex items-baseline justify-between gap-4 border-t border-line pt-5">
            <span className="text-sm text-muted">Total CHF</span>
            <Figure
              value={total}
              size="statement"
              format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            />
          </div>
        </Section>

        <Field
          label="Bemerkung"
          htmlFor="bill-note"
          info={<InfoTip label="Bemerkung">Steht unter dem Total.</InfoTip>}
        >
          <Textarea
            id="bill-note"
            value={note}
            disabled={busy}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>

        <div className="flex flex-col gap-4 border-t border-line pt-5">
          {!ready && (
            <p className="text-sm text-warning">
              Zum Ausstellen fehlen dein Name, deine Adresse oder deine IBAN.{' '}
              <Link
                to="/admin/invoices/settings"
                className="underline underline-offset-4"
              >
                In den Einstellungen ergänzen
              </Link>
            </p>
          )}
          {!reachable && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-sm text-warning">
                Zum Ausstellen fehlen PLZ und Ort des Kunden.
              </p>
              <ManageLink>Adresse ergänzen</ManageLink>
            </div>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            {bill && <DeleteBill bill={bill} disabled={busy} />}
            <Button
              className="max-sm:w-full"
              pending={saving && !issuing}
              disabled={!valid || busy}
              onClick={() => void saveDraft().catch(() => undefined)}
            >
              Entwurf speichern
            </Button>
            <Button
              type="submit"
              variant="primary"
              sound=""
              className="max-sm:w-full"
              pending={issuing}
              disabled={!valid || !ready || !reachable || total <= 0 || busy}
            >
              Ausstellen und PDF laden
            </Button>
          </div>
        </div>
      </form>
    </>
  )
}
