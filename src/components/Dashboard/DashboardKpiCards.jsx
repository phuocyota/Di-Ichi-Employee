import { CalendarClock, CheckCircle2, ChevronRight, UsersRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { Card } from '../Common/Card.jsx'
import { translateStatic } from '../../i18n/translateStatic.js'

const icons = {
  'new-candidates': UsersRound,
  'today-appointments': CalendarClock,
  'pending-tasks': CheckCircle2,
}

export const DashboardKpiCards = ({ kpis, onSelect }) => {
  const { t } = useTranslation()

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {kpis.map((item) => {
        const Icon = icons[item.id] || CheckCircle2
        return (
          <button key={item.id} className="text-left" type="button" onClick={() => onSelect(item)}>
            <Card className="h-full max-md:grid max-md:grid-cols-[auto_1fr_auto] max-md:items-center max-md:gap-x-3 transition hover:border-slate-300 hover:shadow-md">
              <div className="max-md:contents md:flex md:items-start md:justify-between md:gap-3">
                <span className="row-span-2 grid h-11 w-11 place-items-center rounded-lg bg-slate-100 text-slate-700">
                  <Icon size={20} />
                </span>
                <div className="col-start-3 row-start-1 justify-self-end">
                  <Badge tone={item.tone}>{translateStatic(t, item.change)}</Badge>
                </div>
              </div>
              <p className="col-start-2 row-start-1 text-sm md:mt-3 font-medium text-slate-600">{translateStatic(t, item.label)}</p>
              <p className="col-start-2 row-start-2 text-2xl md:mt-1 md:text-3xl font-bold tracking-tight text-brand-navy">{item.value}</p>
              {(item.id === 'new-candidates' || item.id === 'today-appointments') && (
                <span className="col-start-3 row-start-2 inline-flex justify-self-end md:mt-3 items-center gap-1 text-sm font-semibold text-brand-ink">{t('Xem chi tiết')} <ChevronRight size={16} /></span>
              )}
            </Card>
          </button>
        )
      })}
    </div>
  )
}
