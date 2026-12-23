import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '../../components/Common/Button.jsx'
import { Card } from '../../components/Common/Card.jsx'
import { PlacementTestsTable } from '../../components/PlacementTests/PlacementTestsTable.jsx'
import { placementResultStatuses } from '../../datas/appStaticData.js'
import { placementTests } from '../../datas/employeePortalData.js'

export const PlacementTestsPage = () => {
  const { t } = useTranslation()
  const [results, setResults] = useState(placementTests)
  const [searchName, setSearchName] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [editingResult, setEditingResult] = useState(null)
  const [editingStatus, setEditingStatus] = useState(placementResultStatuses[0])

  const filteredResults = useMemo(
    () => results.filter((item) => {
      const matchesName = item.customer.toLowerCase().includes(searchName.trim().toLowerCase())
      const matchesDateFrom = !dateFrom || item.date >= dateFrom
      const matchesDateTo = !dateTo || item.date <= dateTo

      return matchesName && matchesDateFrom && matchesDateTo
    }),
    [dateFrom, dateTo, results, searchName],
  )

  const openEditStatus = (result) => {
    setEditingResult(result)
    setEditingStatus(result.status)
  }

  const saveResultStatus = () => {
    if (!editingResult) return

    setResults((current) => current.map((result) => (
      result.id === editingResult.id ? { ...result, status: editingStatus } : result
    )))
    setEditingResult(null)
    toast.success(t('Đã cập nhật trạng thái kết quả test.'))
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold text-brand-ink">{t('Kiểm tra đầu vào')}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-brand-navy md:text-3xl">{t('Danh sách kết quả test')}</h1>
        <p className="mt-2 text-sm text-slate-600">{t('Lưu và theo dõi kết quả kiểm tra đầu vào, trình độ, gợi ý khóa học và trạng thái tư vấn.')}</p>
      </div>

      <Card>
        <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_180px_180px]">
          <FilterField label={t('Lọc theo tên học sinh')}>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input
                className="!pl-10"
                placeholder={t('Nhập tên học sinh cần tìm')}
                value={searchName}
                onChange={(event) => setSearchName(event.target.value)}
              />
            </div>
          </FilterField>
          <FilterField label={t('Từ ngày')}>
            <input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} />
          </FilterField>
          <FilterField label={t('Đến ngày')}>
            <input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} />
          </FilterField>
        </div>
      </Card>

      <PlacementTestsTable placementTests={filteredResults} onEditStatus={openEditStatus} />

      {editingResult && (
        <EditStatusModal
          result={editingResult}
          status={editingStatus}
          statuses={placementResultStatuses}
          onChange={setEditingStatus}
          onClose={() => setEditingResult(null)}
          onSave={saveResultStatus}
        />
      )}
    </div>
  )
}

const FilterField = ({ children, label }) => (
  <label className="block">
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    <div className="mt-2 form-field">
      {children}
    </div>
  </label>
)

const EditStatusModal = ({ result, status, statuses, onChange, onClose, onSave }) => {
  const { t } = useTranslation()

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-navy/20 p-4">
      <button className="absolute inset-0 cursor-default" type="button" onClick={onClose} aria-label={t('Đóng sửa trạng thái')} />
      <section className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-brand-navy/10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-brand-ink">{t('Kết quả test')}</p>
            <h2 className="mt-1 text-lg font-semibold text-brand-navy">{result.customer}</h2>
            <p className="mt-1 text-sm text-slate-600">{result.score} · {result.level} · {result.recommendation}</p>
          </div>
          <Button className="shrink-0" variant="ghost" type="button" onClick={onClose} aria-label={t('Đóng')}>
            <X size={18} />
          </Button>
        </div>
        <label className="mt-5 block">
          <span className="text-sm font-semibold text-slate-700">{t('Trạng thái')}</span>
          <select
            className="mt-2 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-hover focus:ring-4 focus:ring-brand-hover/45"
            value={status}
            onChange={(event) => onChange(event.target.value)}
          >
            {statuses.map((item) => <option key={item} value={item}>{t(item)}</option>)}
          </select>
        </label>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="ghost" type="button" onClick={onClose}>{t('Hủy')}</Button>
          <Button type="button" onClick={onSave}>{t('Lưu trạng thái')}</Button>
        </div>
      </section>
    </div>
  )
}
