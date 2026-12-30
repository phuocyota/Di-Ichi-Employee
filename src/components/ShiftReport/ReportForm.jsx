import { useTranslation } from 'react-i18next'
import { Button } from '../Common/Button.jsx'
import { Card } from '../Common/Card.jsx'
import { translateStatic } from '../../i18n/translateStatic.js'
import { kpiLabels, selectKpis, suggestions } from '../../pages/ShiftReport/report.js'

const taskStatuses = {
  todo: 'Chưa thực hiện', doing: 'Đang thực hiện', done: 'Hoàn thành', transferred: 'Chuyển ca',
}
const levels = {
  '': 'Chọn mức độ', excellent: 'Hoàn thành tốt', done: 'Hoàn thành',
  partial: 'Hoàn thành một phần', not_done: 'Chưa hoàn thành',
}
const handoverLabels = {
  sale: 'Khách hàng cần Sale tiếp tục chăm sóc',
  cskh: 'Phụ huynh, học viên cần CSKH tiếp tục xử lý',
  unfinished: 'Công việc chưa hoàn thành',
  needReceiver: 'Công việc cần người khác tiếp nhận',
  deadline: 'Deadline cần xử lý',
  issues: 'Vấn đề phát sinh trong ca',
}

const Field = ({ label, value = '', onChange, choices, multiline, readOnly, ...props }) => {
  const { t } = useTranslation()
  if (readOnly) {
    return (
      <div className="min-w-0 text-sm">
        <p className="text-slate-500">{t(label)}</p>
        <p className="whitespace-pre-wrap break-words font-medium">
          {value === '' ? '—' : choices ? translateStatic(t, choices[value]) : value}
        </p>
      </div>
    )
  }
  const control = { value, onChange: (event) => onChange(event.target.value), ...props }
  return (
    <label className="form-field flex min-w-0 flex-col justify-between gap-1 text-sm font-medium">
      {t(label)}
      {choices ? (
        <select {...control}>
          {Object.entries(choices).map(([key, name]) => (
            <option key={key} value={key}>{translateStatic(t, name)}</option>
          ))}
        </select>
      ) : multiline ? <textarea maxLength={1000} {...control} /> : <input maxLength={1000} {...control} />}
    </label>
  )
}

const Section = ({ title, children, expanded }) => (
  <details open={expanded} className="rounded-xl border border-slate-200 bg-white p-4">
    <summary className="cursor-pointer font-bold text-brand-navy">{title}</summary>
    <div className="mt-3 space-y-3">{children}</div>
  </details>
)

const grid = 'grid grid-cols-1 gap-3 sm:grid-cols-2'
const heading = 'font-bold text-brand-navy text-lg'

export const ReportForm = ({ report, options, update, pending, setPending, readOnly }) => {
  const { t } = useTranslation()
  const { content, department, shiftCode } = report
  const { tasks, kpiGroup, kpis, followUps, handover, selfReview } = content
  const change = (patch) => update({ content: { ...content, ...patch } })
  const field = (obj, key, label, setter, props) => (
    <Field key={key} readOnly={readOnly} label={label} value={obj[key]} onChange={(value) => setter({ [key]: value })} {...props} />
  )
  const rowSetter = (key, index) => (patch) => change({
    [key]: content[key].map((row, i) => i === index ? { ...row, ...patch } : row),
  })
  const remove = (key, index) => !readOnly && (
    <Button type="button" variant="ghost" onClick={() => change({ [key]: content[key].filter((_, i) => i !== index) })}>
      {t('Xóa')}
    </Button>
  )
  const selectShift = (code) => {
    const shift = options.shifts.find((item) => item.code === code)
    update({ shiftCode: code, start: shift?.start ?? '', end: shift?.end ?? '' })
  }
  const addTask = (text) => {
    if (!text.trim() || tasks.length >= 30) return
    change({ tasks: [...tasks, { content: text.trim(), status: 'done' }] })
  }
  const addCustom = () => {
    addTask(pending)
    setPending('')
  }
  const changeGroup = (group) => change({
    kpiGroup: group,
    kpis: selectKpis(group, kpis),
    ...(group === 'sale' && { highlightFeedback: '' }),
  })
  const review = (patch) => change({ selfReview: { ...selfReview, ...patch } })

  return (
    <>
      <Card className="space-y-3">
        <p className="text-sm">
          <strong>{options.staff.name}</strong> · {options.branch.name}
          {(options.department || readOnly) && ` · ${(options.department || department).name}`}
        </p>
        {!options.department && !readOnly && (
          <Field label="Bộ phận" required value={department?.id}
            choices={{ '': 'Chọn bộ phận', ...Object.fromEntries(options.departments.map((d) => [d.id, d.name])) }}
            onChange={(id) => update({ department: options.departments.find((d) => d.id === id) })} />
        )}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {field(report, 'workDate', 'Ngày làm việc', update, { type: 'date', required: true })}
          <Field readOnly={readOnly} label="Ca làm việc" required value={shiftCode} onChange={selectShift}
            choices={{ '': 'Chọn ca', ...Object.fromEntries(options.shifts.map((s) => [s.code, s.name])) }} />
          {field(report, 'start', 'Bắt đầu', update, { type: 'time', required: true })}
          {field(report, 'end', 'Kết thúc', update, { type: 'time', required: true })}
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className={heading}>{t('Công việc trong ca')} ({tasks.length}/30)</h2>
        {tasks.map((task, index) => {
          const edit = rowSetter('tasks', index)
          return (
            <div key={index} className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-end gap-1">
                <div className="flex-1 min-w-0">
                  {field(task, 'content', 'Công việc', edit, { required: true, pattern: '.*\\S.*' })}
                </div>
                {remove('tasks', index)}
              </div>
              <div className="grid gap-2 md:grid-cols-3">
                {field(task, 'status', 'Trạng thái', edit, { choices: taskStatuses })}
                {field(task, 'result', 'Kết quả', edit)}
                {field(task, 'note', 'Ghi chú', edit)}
              </div>
              <details open={readOnly}>
                <summary className="cursor-pointer py-2 text-sm font-semibold text-brand-ink">{t('Chi tiết')}</summary>
                <div className="grid gap-2 md:grid-cols-3">
                  {field(task, 'place', 'Địa điểm', edit)}
                  {field(task, 'time', 'Thời gian', edit)}
                  {field(task, 'collaborator', 'Người phối hợp', edit)}
                </div>
              </details>
            </div>
          )
        })}
        {!readOnly && tasks.length < 30 && (
          <>
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <Field label="Công việc khác" value={pending} onChange={setPending}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                      event.preventDefault()
                      addCustom()
                    }
                  }} />
              </div>
              <Button type="button" variant="secondary" disabled={!pending.trim()} onClick={addCustom}>{t('Thêm')}</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((text) => (
                <button key={text} type="button" disabled={tasks.length === 29 && !!pending.trim()}
                  className="rounded-xl bg-brand-soft px-3 py-2.5 text-left text-sm font-medium text-brand-ink hover:bg-brand-tint disabled:opacity-50"
                  onClick={() => addTask(text)}>+ {t(text)}</button>
              ))}
            </div>
          </>
        )}
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className={heading}>KPI</h2>
          <Field readOnly={readOnly} label="Nhóm KPI" choices={{ sale: 'Sale', cskh: 'CSKH' }} value={kpiGroup} onChange={changeGroup} />
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {Object.entries(kpiLabels[kpiGroup]).map(([key, label]) =>
            field(kpis, key, label, (patch) => change({ kpis: { ...kpis, ...patch } }),
              { type: 'number', min: 0, step: 1, inputMode: 'numeric' }),
          )}
        </div>
        {kpiGroup === 'cskh' && field(content, 'highlightFeedback', 'Phản hồi nổi bật', change, { multiline: true })}
      </Card>

      <Section title={`${t('Theo dõi tiếp')} (${followUps.length}/20)`} expanded={readOnly && !!followUps.length}>
        {followUps.map((row, index) => {
          const edit = rowSetter('followUps', index)
          return (
            <div key={index} className={grid}>
              {field(row, 'name', 'Họ và tên', edit, { required: true, pattern: '.*\\S.*' })}
              {field(row, 'content', 'Nội dung', edit)}
              {field(row, 'status', 'Trạng thái', edit)}
              {field(row, 'nextAction', 'Bước tiếp theo', edit)}
              {field(row, 'deadline', 'Hạn xử lý', edit, { type: 'date' })}
              {field(row, 'assignee', 'Người phụ trách', edit)}
              {remove('followUps', index)}
            </div>
          )
        })}
        {!readOnly && followUps.length < 20 && (
          <Button type="button" variant="secondary" onClick={() => change({ followUps: [...followUps, { name: '' }] })}>
            {t('Thêm người cần theo dõi')}
          </Button>
        )}
      </Section>
      <Section title={t('Bàn giao')}>
        <div className={grid}>
          {Object.entries(handoverLabels).map(([key, label]) =>
            field(handover, key, label, (patch) => change({ handover: { ...handover, ...patch } }), { multiline: true }),
          )}
        </div>
      </Section>
      <Section title={t('Kế hoạch và đề xuất')}>
        {field(content, 'nextPlan', 'Kế hoạch ca tiếp theo', change, { multiline: true, maxLength: 2000 })}
        {field(content, 'suggestions', 'Đề xuất', change, { multiline: true, maxLength: 2000 })}
      </Section>
      <Section title={t('Tự đánh giá')}>
        {field(selfReview, 'level', 'Mức độ hoàn thành', review, { choices: levels })}
        {field(selfReview, 'difficulties', 'Khó khăn', review, { multiline: true })}
        {field(selfReview, 'supportNeeded', 'Hỗ trợ cần thiết', review, { multiline: true })}
      </Section>
    </>
  )
}
