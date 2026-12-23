import { GraduationCap, PauseCircle, UserRoundX, UsersRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'

const icons = {
  lead: UsersRound,
  studying: GraduationCap,
  reserved: PauseCircle,
  stopped: UserRoundX,
}

export const PotentialCandidatesOverviewCards = ({ items, selectedId, onSelect }) => {
  const { t } = useTranslation()

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => {
        const Icon = icons[item.id] || UsersRound
        const isSelected = item.id === selectedId

        return (
          <button
            key={item.id}
            className={cn(
              'rounded-2xl border bg-white p-4 text-left shadow-card transition',
              isSelected ? 'border-brand ring-1 ring-brand' : 'border-slate-200 hover:border-brand hover:bg-brand-soft',
            )}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={isSelected}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={cn('grid h-10 w-10 place-items-center rounded-lg', item.iconClassName)}>
                <Icon size={20} />
              </span>
              <span className="text-2xl font-bold tracking-tight text-brand-navy">{item.count}</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-brand-navy">{t(item.label)}</p>
            <p className="mt-1 text-xs font-semibold text-slate-600">{t(item.description)}</p>
          </button>
        )
      })}
    </div>
  )
}
