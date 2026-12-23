import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '../Common/Card.jsx'
import { candidateStatusOptions } from '../../datas/potentialCandidatesData.js'

export const PotentialCandidatesSearch = ({
  appointmentDateFrom,
  appointmentDateTo,
  keyword,
  showStatusFilter = true,
  statusFilter,
  onAppointmentDateFromChange,
  onAppointmentDateToChange,
  onKeywordChange,
  onStatusFilterChange,
}) => {
  const { t } = useTranslation()

  return (
    <Card>
      <div className={showStatusFilter ? 'grid gap-3 lg:grid-cols-[minmax(260px,1fr)_180px_180px_180px]' : 'grid gap-3 lg:grid-cols-[minmax(260px,1fr)_180px_180px]'}>
        <FilterField label={t('Tìm kiếm')} className="xl:min-w-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              className="!pl-10"
              value={keyword}
              onChange={(event) => onKeywordChange(event.target.value)}
              placeholder={t('Tìm tên, trường, phụ huynh, địa chỉ, khóa học...')}
            />
          </div>
        </FilterField>
        {showStatusFilter && (
          <FilterField label={t('Trạng thái')}>
            <select
              value={statusFilter}
              onChange={(event) => onStatusFilterChange(event.target.value)}
            >
              {candidateStatusOptions.map((status) => <option key={status} value={status}>{t(status)}</option>)}
            </select>
          </FilterField>
        )}
        <FilterField label={t('Lịch từ ngày')}>
          <input type="date" value={appointmentDateFrom} onChange={(event) => onAppointmentDateFromChange(event.target.value)} />
        </FilterField>
        <FilterField label={t('Đến ngày')}>
          <input type="date" value={appointmentDateTo} onChange={(event) => onAppointmentDateToChange(event.target.value)} />
        </FilterField>
      </div>
    </Card>
  )
}

const FilterField = ({ children, className = '', label }) => (
  <label className={`block ${className}`.trim()}>
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    <div className="mt-2 form-field">
      {children}
    </div>
  </label>
)
