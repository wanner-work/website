import List from '@/components/admin/ui/list/List'
import ListItem from '@/components/admin/ui/list/ListItem'
import SectionHeader from '@/components/admin/ui/SectionHeader'
import Skeleton from '@/components/admin/ui/Skeleton'
import BOARD_LAYOUT from '@/constants/pushups/BOARD_LAYOUT'
import PUSHUPS from '@/constants/pushups/PUSHUPS'
import cn from '@/methods/ui/cn'

interface Props {
  running: boolean
  teamRows?: number
}

const CELL = 'flex h-14 items-center justify-center bg-background'

export default function PushupsSkeleton({ running, teamRows = 3 }: Props) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-10">
      <div className="border border-line">
        <div className="px-4 py-5 md:px-6 md:py-6">
          <div className="flex min-h-11 items-center gap-3">
            <Skeleton className={cn('h-4', running ? 'w-12' : 'w-28')} />
            <Skeleton className="h-3.5 w-32 max-w-1/2" />
          </div>
          {running ? (
            <>
              <div className="mt-6 flex h-27 items-end gap-3 pb-4 md:mt-8">
                <Skeleton className="h-16 w-20" />
                <Skeleton className="h-6 w-12" />
                <Skeleton className="ml-auto h-4 w-14" />
              </div>
              <Skeleton className="mt-6 h-2 w-full" />
            </>
          ) : (
            <div className="mt-6 flex flex-col gap-2 md:mt-8">
              <div className="flex h-5 items-center">
                <Skeleton className="h-3.5 w-36" />
              </div>
              <div
                className={cn(
                  BOARD_LAYOUT.startFigure,
                  'flex items-end pointer-coarse:items-center'
                )}
              >
                <Skeleton className="h-13 w-20 pointer-coarse:h-3.5 pointer-coarse:w-6" />
              </div>
            </div>
          )}
        </div>
        {running ? (
          <div className={BOARD_LAYOUT.dayControls}>
            <div className={BOARD_LAYOUT.quick}>
              {PUSHUPS.quick.map((value) => (
                <div key={value} className={CELL}>
                  <Skeleton className="h-3.5 w-6" />
                </div>
              ))}
            </div>
            <div
              className={cn(
                CELL,
                'col-span-2 justify-start px-5 md:col-span-1'
              )}
            >
              <Skeleton className="h-3.5 w-12" />
            </div>
            <div className={BOARD_LAYOUT.actions}>
              <div className={cn(CELL, 'col-span-2 md:col-span-1')}>
                <Skeleton className="h-3.5 w-14 max-w-3/4" />
              </div>
              <div className={cn(CELL, 'col-span-4 md:col-span-1')}>
                <Skeleton className="h-3.5 w-24 max-w-3/4" />
              </div>
            </div>
          </div>
        ) : (
          <div className={BOARD_LAYOUT.startControls}>
            {PUSHUPS.startPresets.map((value) => (
              <div key={value} className={CELL}>
                <Skeleton className="h-3.5 w-6" />
              </div>
            ))}
            <div
              className={cn(
                CELL,
                'col-span-5 justify-start px-5 md:col-span-1'
              )}
            >
              <Skeleton className="h-3.5 w-20 max-w-full" />
            </div>
            <div className={cn(CELL, 'col-span-5 md:col-span-1')}>
              <Skeleton className="h-3.5 w-28" />
            </div>
          </div>
        )}
        <div className={BOARD_LAYOUT.stats}>
          {[0, 1, 2].map((index) => (
            <div key={index} className={BOARD_LAYOUT.stat}>
              <div className="flex h-4 items-center">
                <Skeleton className="h-3 w-16 max-w-full" />
              </div>
              <div className="mt-1 flex h-8.5 items-center">
                <Skeleton className="h-4 w-9" />
              </div>
            </div>
          ))}
        </div>
      </div>
      {teamRows > 0 && (
        <section>
          <SectionHeader title={<Skeleton className="h-4 w-16" />} />
          <List>
            {Array.from({ length: teamRows }, (_, index) => (
              <ListItem
                key={index}
                title={
                  <span className="flex h-5 items-center">
                    <Skeleton className="h-3.5 w-24" />
                  </span>
                }
                subtitle={
                  <span className="flex h-4.5 items-center gap-3">
                    <Skeleton className="h-3 w-9" />
                    <Skeleton className="h-3 w-16" />
                  </span>
                }
              >
                <span className="flex h-11 w-11 items-center justify-center md:h-8">
                  <Skeleton className="h-3.5 w-6" />
                </span>
              </ListItem>
            ))}
          </List>
        </section>
      )}
    </div>
  )
}
