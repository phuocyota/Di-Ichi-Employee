import { Eye, GraduationCap, Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { DataTable } from '../Common/DataTable.jsx'
import { candidateStatusTone } from '../../datas/potentialCandidatesData.js'

export const PotentialCandidatesTable = ({ candidates, canConvert, onConvert, onDelete, onEdit, onView, rowNumberOffset = 0 }) => {
  const { t } = useTranslation()
  const columns = [
    { header: 'STT', cell: ({ row }) => rowNumberOffset + row.index + 1 },
    { header: 'Tên', accessorKey: 'name' },
    { header: 'Giới tính', cell: ({ row }) => t(row.original.gender) },
    { header: 'Trường', accessorKey: 'school' },
    { header: 'Lớp', accessorKey: 'className' },
    {
      header: 'Chứng chỉ đang có',
      cell: ({ row }) => (
        <div className="flex min-w-44 flex-wrap gap-1.5">
          {(row.original.certificates || []).map((certificate) => <Badge key={certificate} tone="slate">{certificate}</Badge>)}
        </div>
      ),
    },
    { header: 'Thông tin phụ huynh', accessorKey: 'parentInfo' },
    { header: 'SĐT phụ huynh', accessorKey: 'parentPhone' },
    { header: 'Địa chỉ nhà ở', accessorKey: 'address' },
    {
      header: 'Khóa học mong muốn',
      cell: ({ row }) => (
        <div className="flex min-w-52 flex-wrap gap-1.5">
          {(row.original.desiredCourses || []).map((course) => <Badge key={course}>{course}</Badge>)}
        </div>
      ),
    },
    { header: 'Lịch rảnh', accessorKey: 'freeSchedule' },
    { header: 'Số lần gọi', cell: ({ row }) => row.original.callCount ?? 0 },
    { header: 'Trạng thái', cell: ({ row }) => <Badge tone={candidateStatusTone[row.original.status]}>{t(row.original.status)}</Badge> },
    {
      header: 'Thao tác',
      cell: ({ row }) => (
        <div className="flex min-w-max items-center gap-1">
          <button className="grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition hover:bg-brand-soft hover:text-brand-ink" type="button" onClick={() => onView(row.original)} aria-label={t('Xem ứng viên')}>
            <Eye size={16} />
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition hover:bg-brand-soft hover:text-brand-ink" type="button" onClick={() => onEdit(row.original)} aria-label={t('Sửa ứng viên')}>
            <Pencil size={16} />
          </button>
          {canConvert(row.original) && (
            <button className="grid h-10 w-10 place-items-center rounded-lg text-brand-ink transition hover:bg-brand-soft" type="button" onClick={() => onConvert(row.original)} aria-label={t('Chuyển thành học viên')} title={t('Chuyển thành học viên')}>
              <GraduationCap size={16} />
            </button>
          )}
          <button className="grid h-10 w-10 place-items-center rounded-lg text-rose-700 transition hover:bg-rose-50 hover:text-rose-700" type="button" onClick={() => onDelete(row.original)} aria-label={t('Xóa ứng viên')}>
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ]

  return <DataTable columns={columns} data={candidates} />
}
