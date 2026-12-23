import { Download, FileUp, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '../Common/Button.jsx'

// Tạm ẩn Import/Export: backend chưa có `POST /potential-candidates/import` và `GET /potential-candidates/export`.
const SHOW_FILE_ACTIONS = false

export const PotentialCandidatesHeader = ({ onExport, onImportFile, onToggleForm }) => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <p className="text-sm font-bold text-brand-ink">{t('Ứng viên tiềm năng')}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-brand-navy md:text-3xl">{t('Danh sách ứng viên')}</h1>
        <p className="mt-2 text-sm text-slate-600">{t('Quản lý học viên tiềm năng, thông tin phụ huynh, chứng chỉ, khóa học mong muốn và lịch rảnh.')}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={onToggleForm}><Plus size={18} /> {t('Thêm mới ứng viên')}</Button>
        {SHOW_FILE_ACTIONS && (
          <>
            <label className="inline-flex min-h-10 pointer-coarse:min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-brand-navy hover:bg-slate-50 px-4 py-2 text-sm font-semibold transition">
              <FileUp size={18} /> Import
              <input className="sr-only" type="file" accept=".csv,.json,application/json,text/csv" onChange={onImportFile} />
            </label>
            <Button variant="secondary" onClick={onExport}><Download size={18} /> Export</Button>
          </>
        )}
      </div>
    </div>
  )
}
