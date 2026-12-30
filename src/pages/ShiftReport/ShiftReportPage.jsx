import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Button } from '../../components/Common/Button.jsx'
import { PageHeader } from '../../components/Common/PageHeader.jsx'
import { ReportForm } from '../../components/ShiftReport/ReportForm.jsx'
import { ReportList } from '../../components/ShiftReport/ReportList.jsx'
import {
  getMyShiftReport, getShiftReportOptions, saveShiftReport, submitShiftReport,
} from '../../services/shiftReportApi.js'
import { errorMessage, newReport, reportInput } from './report.js'

export const ShiftReportPage = () => {
  const { t } = useTranslation()
  const [options, setOptions] = useState(null)
  const [retry, setRetry] = useState(0)
  const [report, setReport] = useState(null)
  const [pending, setPending] = useState('')
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState(null)
  const [revision, setRevision] = useState(0)
  const saving = useRef(false)
  const readOnly = report?.status === 'submitted'

  useEffect(() => {
    const controller = new AbortController()
    setError(null)
    getShiftReportOptions(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setOptions(data)
        setReport(newReport(data))
      })
      .catch((cause) => {
        if (!controller.signal.aborted) setError(cause)
      })
    return () => controller.abort()
  }, [retry])

  const openReport = async (id) => {
    if (busy || ((dirty || pending.trim()) && !window.confirm(t('Bỏ các thay đổi chưa lưu?')))) return
    setBusy('open')
    setError(null)
    try {
      const next = id ? await getMyShiftReport(id) : newReport(options)
      setReport(next)
      setDirty(false)
      setPending('')
      window.scrollTo({ top: 0 })
    } catch (cause) {
      toast.error(errorMessage(cause, t))
    } finally {
      setBusy('')
    }
  }

  const save = async (event) => {
    event.preventDefault()
    if (busy || saving.current || readOnly) return
    const submit = event.nativeEvent.submitter?.value === 'submit'
    const input = reportInput(report, options)
    if (pending.trim()) input.content.tasks.push({ content: pending.trim(), status: 'done' })
    if (submit && !input.content.tasks.length) {
      toast.error(t('Thêm ít nhất một công việc trước khi gửi.'))
      return
    }
    if (submit && !window.confirm(t('Gửi báo cáo? Sau khi gửi, bạn không thể chỉnh sửa.'))) return

    saving.current = true
    setBusy(submit ? 'submit' : 'save')
    setError(null)
    let saved = false
    try {
      const draft = await saveShiftReport(report, input)
      // Giữ id và version vừa lưu kể cả khi bước gửi thất bại.
      saved = true
      setReport(draft)
      setDirty(false)
      setPending('')
      if (submit) setReport(await submitShiftReport(draft.id, draft.version))
      toast.success(submit ? t('Đã gửi báo cáo.') : t('Đã lưu nháp.'))
    } catch (cause) {
      setError(cause)
    } finally {
      if (saved) setRevision((value) => value + 1)
      saving.current = false
      setBusy('')
    }
  }

  if (!options) return error ? (
    <div role="alert" className="text-rose-700">
      {errorMessage(error, t)}
      <Button variant="ghost" onClick={() => setRetry(retry + 1)}>{t('Thử lại')}</Button>
    </div>
  ) : <p>{t('Đang tải...')}</p>

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PageHeader title={t('Báo cáo cuối ca')}
          description={readOnly ? t('Đã gửi · Chỉ xem') : report.id ? t('Nháp') : t('Báo cáo mới')} />
        <div className="flex items-center gap-4">
          <a className="text-sm font-semibold text-brand-ink xl:hidden" href="#my-reports">{t('Báo cáo của tôi')}</a>
          {(report.id || dirty || pending) && (
            <Button variant="secondary" disabled={!!busy} onClick={() => openReport()}>{t('Báo cáo mới')}</Button>
          )}
        </div>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <form className="min-w-0" onSubmit={save}
          onInvalid={(event) => {
            const section = event.target.closest('details')
            if (section) section.open = true
          }}>
          <fieldset disabled={readOnly || !!busy} className="min-w-0 space-y-4">
            <ReportForm key={report.id || 'new'} options={options} report={report} readOnly={readOnly}
              pending={pending} setPending={setPending} update={(patch) => {
                setReport({ ...report, ...patch })
                setDirty(true)
              }} />
          </fieldset>
          {!readOnly && (
            <div className="sticky bottom-0 z-10 mt-3 rounded-xl border border-slate-200 bg-white p-3 shadow-card">
              {error && <p role="alert" className="mb-2 text-sm text-rose-700">{errorMessage(error, t)}</p>}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" type="submit" value="draft" disabled={!!busy}>
                  {busy === 'save' ? t('Đang lưu...') : t('Lưu nháp')}
                </Button>
                <Button type="submit" value="submit" disabled={!!busy}>
                  {busy === 'submit' ? t('Đang gửi...') : t('Gửi báo cáo')}
                </Button>
              </div>
            </div>
          )}
        </form>
        <div>
          {busy === 'open' && <p role="status">{t('Đang tải...')}</p>}
          <ReportList key={revision} onOpen={openReport} activeId={report.id} busy={!!busy} />
        </div>
      </div>
    </>
  )
}
