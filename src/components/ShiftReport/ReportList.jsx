import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { Button } from '../Common/Button.jsx'
import { Card } from '../Common/Card.jsx'
import { getMyShiftReports } from '../../services/shiftReportApi.js'
import { errorMessage } from '../../pages/ShiftReport/report.js'
import { translateStatic } from '../../i18n/translateStatic.js'

export const ReportList = ({ onOpen, activeId, busy }) => {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [retry, setRetry] = useState(0)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    setError(null)
    setData(null)
    getMyShiftReports(page, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setData(result)
      })
      .catch((cause) => {
        if (!controller.signal.aborted) setError(cause)
      })
    return () => controller.abort()
  }, [page, retry])

  return (
    <aside id="my-reports" className="scroll-mt-24">
      <Card className="space-y-3 text-sm">
        <h2 className="text-lg font-bold text-brand-navy">{t('Báo cáo của tôi')}</h2>
        {error ? (
          <div role="alert" className="text-rose-700">
            {errorMessage(error, t)}
            <Button variant="ghost" onClick={() => setRetry(retry + 1)}>{t('Thử lại')}</Button>
          </div>
        ) : !data ? <p>{t('Đang tải...')}</p> : !data.items.length && <p>{t('Chưa có báo cáo nào.')}</p>}
        {data?.items.map((item) => {
          const submitted = item.status === 'submitted'
          return (
            <button key={item.id} disabled={busy} aria-current={activeId === item.id}
              className="block w-full space-y-1 rounded-xl border border-slate-200 p-3 text-left hover:border-brand aria-current:border-brand aria-current:bg-brand-soft"
              onClick={() => onOpen(item.id)}>
              <span className="flex flex-wrap items-center justify-between gap-2">
                <strong>{item.workDate.split('-').reverse().join('/')}</strong>
                <Badge tone={submitted ? 'green' : 'amber'}>{submitted ? t('Đã gửi') : t('Nháp')}</Badge>
              </span>
              <span className="block">{translateStatic(t, item.shiftName)} · {item.start} – {item.end}</span>
              <span className="block text-slate-600">
                {t('Hoàn thành {{done}}/{{total}} công việc', { done: item.doneCount, total: item.taskCount })}
              </span>
            </button>
          )
        })}
        {data && data.total > data.size && (
          <div className="flex items-center justify-between">
            <Button variant="secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>{t('Trước')}</Button>
            {page} / {Math.ceil(data.total / data.size)}
            <Button variant="secondary" disabled={page * data.size >= data.total} onClick={() => setPage(page + 1)}>{t('Sau')}</Button>
          </div>
        )}
      </Card>
    </aside>
  )
}
