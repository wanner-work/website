import { Select as SelectPrimitive } from '@base-ui/react/select'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import type SelectOption from '@/interfaces/admin/SelectOption'
import type SelectOptionGroup from '@/interfaces/admin/SelectOptionGroup'
import cn from '@/methods/ui/cn'
import SelectGroup from './SelectGroup'
import SelectGroupLabel from './SelectGroupLabel'
import SelectItem from './SelectItem'

interface Props {
  value?: string
  onValueChange?: (value: string) => void
  // Rendered as the options. `children` can replace them with a custom
  // list (e.g. grouped with SelectGroup); `items` then still names the
  // labels shown in the trigger.
  items?: readonly (SelectOption | SelectOptionGroup)[]
  children?: ReactNode
  placeholder?: string
  'aria-label'?: string
  size?: 'sm' | 'md' | 'lg'
  // `field` is a bordered form field like Input; `quiet` is a compact
  // filter trigger without a frame.
  variant?: 'field' | 'quiet'
  disabled?: boolean
  name?: string
  id?: string
  className?: string
}

// A select on Base UI Select: typeahead, keyboard, touch and the popup
// positioning (also inside a dialog) come from Base UI. Controlled via
// `value` and `onValueChange`.
export default function Select({
  value,
  onValueChange,
  items,
  children,
  placeholder,
  'aria-label': ariaLabel,
  size = 'md',
  variant = 'field',
  disabled,
  name,
  id,
  className
}: Props) {
  // Base UI names the trigger value from a flat item list; groups still
  // shape the popup below.
  const rootItems = items?.flatMap((entry) =>
    'items' in entry ? entry.items : [entry]
  )
  const list =
    children ??
    items?.map((entry) =>
      'items' in entry ? (
        <SelectGroup key={entry.label}>
          <SelectGroupLabel>{entry.label}</SelectGroupLabel>
          {entry.items.map((item) => (
            <SelectItem
              key={item.value}
              value={item.value}
              disabled={item.disabled}
            >
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      ) : (
        <SelectItem
          key={entry.value}
          value={entry.value}
          disabled={entry.disabled}
        >
          {entry.label}
        </SelectItem>
      )
    )

  return (
    <SelectPrimitive.Root
      value={value}
      onValueChange={(next) => {
        if (next != null) {
          onValueChange?.(next)
        }
      }}
      items={rootItems as SelectPrimitive.Root.Props<string>['items']}
      disabled={disabled}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        aria-label={ariaLabel}
        data-ruido="select"
        className={cn(
          'flex min-w-0 cursor-pointer items-center justify-between gap-2 text-left text-foreground transition outline-none select-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 [&_svg]:shrink-0',
          variant === 'field' &&
            'w-full border border-line bg-transparent hover:border-faint focus-visible:border-foreground data-popup-open:border-foreground',
          variant === 'field' &&
            {
              sm: 'h-8 px-3 text-xs pointer-coarse:text-base',
              md: 'h-10 px-3.5 text-sm pointer-coarse:text-base',
              lg: 'h-11 px-4 text-sm pointer-coarse:text-base'
            }[size],
          variant === 'quiet' &&
            'h-11 bg-background px-4 text-sm hover:bg-surface focus-visible:bg-surface data-popup-open:bg-surface',
          className
        )}
      >
        <SelectPrimitive.Value
          placeholder={placeholder}
          className="min-w-0 flex-1 truncate data-placeholder:text-faint"
        />
        <SelectPrimitive.Icon className="text-muted">
          <ChevronDown />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          sideOffset={4}
          align="start"
          alignItemWithTrigger={false}
          className="isolate z-50 outline-none"
        >
          <SelectPrimitive.Popup
            data-slot="select-popup"
            className="flex max-h-(--available-height) w-fit min-w-(--anchor-width) max-w-(--available-width) flex-col overflow-hidden border border-line bg-background text-foreground shadow-md outline-none transition duration-150 ease-glide origin-(--transform-origin) data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none"
          >
            <SelectPrimitive.List className="max-h-72 min-h-0 overflow-y-auto overscroll-contain p-1">
              {list}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}
