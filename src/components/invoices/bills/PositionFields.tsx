import { Copy, Plus, X } from 'lucide-react'
import Button from '@/components/admin/ui/Button'
import Input from '@/components/admin/ui/Input'
import Tooltip from '@/components/admin/ui/tooltip/Tooltip'
import type PositionDraft from '@/interfaces/invoices/PositionDraft'
import getLineTotal from '@/methods/invoices/amounts/getLineTotal'
import formatAmount from '@/methods/invoices/format/formatAmount'
import copyPosition from '@/methods/invoices/positions/copyPosition'
import createPosition from '@/methods/invoices/positions/createPosition'
import parsePosition from '@/methods/invoices/positions/parsePosition'
import cn from '@/methods/ui/cn'
import PositionCell from './PositionCell'

interface Props {
  positions: PositionDraft[]
  onChange: (positions: PositionDraft[]) => void
  showPeriod: boolean
  showQuantity: boolean
  disabled?: boolean
}

// The lines of the form: joined rows in one frame, the labels above the
// first row (on phones above every field).
export default function PositionFields({
  positions,
  onChange,
  showPeriod,
  showQuantity,
  disabled
}: Props) {
  const change = (key: string, patch: Partial<PositionDraft>) => {
    onChange(
      positions.map((position) =>
        position.key === key ? { ...position, ...patch } : position
      )
    )
  }
  const copy = (index: number) => {
    onChange(positions.toSpliced(index + 1, 0, copyPosition(positions[index]!)))
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-6 md:gap-2">
        {positions.map((position, index) => {
          const parsed = parsePosition(position)
          const field = (
            name: 'period' | 'description' | 'quantity' | 'unit' | 'unitPrice'
          ) => ({
            value: position[name],
            disabled,
            onChange: (event: { target: { value: string } }) =>
              change(position.key, { [name]: event.target.value })
          })
          const first = index === 0

          return (
            <li
              key={position.key}
              className="flex flex-wrap items-end gap-2 md:flex-nowrap"
            >
              {showPeriod && (
                <PositionCell
                  label="Zeitraum"
                  first={first}
                  className="w-full md:w-32"
                >
                  <Input {...field('period')} placeholder="2024" />
                </PositionCell>
              )}
              <PositionCell
                label="Beschreibung"
                first={first}
                className="w-full md:w-auto md:flex-1"
              >
                <Input {...field('description')} required />
              </PositionCell>
              {showQuantity && (
                <>
                  <PositionCell
                    label="Menge"
                    first={first}
                    className="flex-1 md:w-20 md:flex-none"
                  >
                    <Input
                      {...field('quantity')}
                      inputMode="decimal"
                      required
                      className="text-right"
                    />
                  </PositionCell>
                  <PositionCell
                    label="Einheit"
                    first={first}
                    className="flex-1 md:w-24 md:flex-none"
                  >
                    <Input {...field('unit')} placeholder="Std." />
                  </PositionCell>
                </>
              )}
              <PositionCell
                label={showQuantity ? 'Preis' : 'Betrag'}
                first={first}
                className="flex-1 md:w-28 md:flex-none"
              >
                <Input
                  {...field('unitPrice')}
                  inputMode="decimal"
                  placeholder="0.00"
                  required
                  className="text-right"
                />
              </PositionCell>
              {showQuantity && (
                <span
                  className={cn(
                    'hidden h-10 w-28 shrink-0 items-center justify-end text-sm tabular-nums md:flex',
                    !parsed && 'text-faint'
                  )}
                >
                  {parsed
                    ? formatAmount(
                        getLineTotal(parsed.quantity, parsed.unitPrice)
                      )
                    : '–'}
                </span>
              )}
              <span className="flex shrink-0">
                <Tooltip content="Position kopieren">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Position kopieren"
                    disabled={disabled}
                    onClick={() => copy(index)}
                  >
                    <Copy />
                  </Button>
                </Tooltip>
                <Tooltip content="Position entfernen">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Position entfernen"
                    disabled={disabled || positions.length === 1}
                    onClick={() =>
                      onChange(
                        positions.filter((item) => item.key !== position.key)
                      )
                    }
                  >
                    <X />
                  </Button>
                </Tooltip>
              </span>
            </li>
          )
        })}
      </ul>
      <Button
        className="self-start"
        disabled={disabled}
        onClick={() => onChange([...positions, createPosition()])}
      >
        <Plus /> Position hinzufügen
      </Button>
    </div>
  )
}
