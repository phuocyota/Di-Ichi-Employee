import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { Card } from '../Common/Card.jsx'
import { translateStatic } from '../../i18n/translateStatic.js'

export const DashboardListCards = ({ appointments, customers, onOpenAppointments, onOpenCandidates }) => {
  const { t } = useTranslation()

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <button className="flex w-full flex-wrap items-center justify-between gap-2 text-left text-lg font-semibold text-brand-navy transition hover:text-brand-ink" type="button" onClick={onOpenAppointments}>
          {t('Lịch hẹn hôm nay')}
          <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-ink">{t('Xem chi tiết')} <ChevronRight size={16} /></span>
        </button>
        <div className="mt-3 divide-y divide-slate-200">
          {appointments.slice(0, 3).map((item) => (
            <button key={item.id} className="flex w-full items-center justify-between gap-3 py-4 text-left transition hover:bg-brand-soft" type="button" onClick={onOpenAppointments}>
              <div>
                <p className="font-semibold text-brand-navy">{item.time} - {item.customer}</p>
                <p className="text-sm text-slate-600">{translateStatic(t, item.type)} {t('tại')} {item.room}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">{t('Xem chi tiết')} <ChevronRight size={14} /></span>
              </div>
              <Badge tone={item.status === 'Đã xác nhận' ? 'green' : 'amber'}>{translateStatic(t, item.status)}</Badge>
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <button className="flex w-full flex-wrap items-center justify-between gap-2 text-left text-lg font-semibold text-brand-navy transition hover:text-brand-ink" type="button" onClick={onOpenCandidates}>
          {t('Ứng viên mới')}
          <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-ink">{t('Xem chi tiết')} <ChevronRight size={16} /></span>
        </button>
        <div className="mt-3 divide-y divide-slate-200">
          {customers.slice(0, 3).map((item) => (
            <button key={item.id} className="flex w-full items-center justify-between gap-3 py-4 text-left transition hover:bg-brand-soft" type="button" onClick={onOpenCandidates}>
              <div>
                <p className="font-semibold text-brand-navy">{item.name}</p>
                <p className="text-sm text-slate-600">{item.source} - {translateStatic(t, item.nextAction)}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">{t('Xem chi tiết')} <ChevronRight size={14} /></span>
              </div>
              <Badge>{translateStatic(t, item.status)}</Badge>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
