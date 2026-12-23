import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '../Common/Card.jsx'
import { appointmentStatuses, appointmentTypes } from '../../datas/appStaticData.js'
import { allAppointmentsOption } from './appointmentHelpers.js'

export const AppointmentFilters = ({
  dateFrom,
  dateTo,
  keyword,
  statusFilter,
  typeFilter,
  onDateFromChange,
  onDateToChange,
  onKeywordChange,
  onStatusFilterChange,
  onTypeFilterChange,
}) => {
  const { t } = useTranslation()

  return (
    <Card>
      <div className="grid grid-cols-2 gap-3 [&>label:first-child]:col-span-2 xl:grid-cols-[minmax(0,1fr)_repeat(4,10rem)] xl:[&>label:first-child]:col-span-1">
        <FilterField label={t('Tìm kiếm')}>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input className="!pl-10 pr-3" placeholder={t('Tìm theo tên ứng viên, SĐT phụ huynh, phòng, trạng thái...')} value={keyword} onChange={(event) => onKeywordChange(event.target.value)} />
          </div>
        </FilterField>
        <FilterField label={t('Lịch từ ngày')}>
          <input type="date" value={dateFrom} onChange={(event) => onDateFromChange(event.target.value)} />
        </FilterField>
        <FilterField label={t('Đến ngày')}>
          <input type="date" value={dateTo} onChange={(event) => onDateToChange(event.target.value)} />
        </FilterField>
        <FilterField label={t('Trạng thái')}>
          <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)}>
            {[allAppointmentsOption, ...appointmentStatuses].map((status) => <option key={status} value={status}>{t(status)}</option>)}
          </select>
        </FilterField>
        <FilterField label={t('Loại lịch hẹn')}>
          <select value={typeFilter} onChange={(event) => onTypeFilterChange(event.target.value)}>
            {[allAppointmentsOption, ...appointmentTypes].map((type) => <option key={type} value={type}>{t(type)}</option>)}
          </select>
        </FilterField>
      </div>
    </Card>
  )
}

const FilterField = ({ label, children }) => (
  <label className="block min-w-0">
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    <div className="mt-2 form-field">
      {children}
    </div>
  </label>
)
