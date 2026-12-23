import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { DataTable } from '../Common/DataTable.jsx'

export const ClassesTable = ({ classes, onView }) => {
  const { t } = useTranslation()
  const columns = [
    { header: 'Lớp học', accessorKey: 'name' },
    { header: 'Khóa học', accessorKey: 'course' },
    { header: 'Giáo viên', accessorKey: 'teacher' },
    { header: 'Lịch học', accessorKey: 'schedule' },
    { header: 'Sĩ số', cell: ({ row }) => <Badge>{row.original.students}</Badge> },
    { header: 'Phòng', accessorKey: 'room' },
    {
      header: 'Thao tác',
      cell: ({ row }) => (
        <button className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-soft hover:text-brand-navy" type="button" onClick={() => onView(row.original)}>
          {t('Xem chi tiết')}
        </button>
      ),
    },
  ]

  return <DataTable columns={columns} data={classes} />
}
