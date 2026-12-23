import dayjs from 'dayjs'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { convertPotentialCandidate, getPotentialCandidateClassOptions } from '../../services/potentialCandidatesApi.js'
import { Button } from '../Common/Button.jsx'

const weekdays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

const formatSchedule = (schedule, t) => {
  const groups = new Map()
  for (const { weekday, startTime, endTime } of schedule) {
    const time = `${startTime}–${endTime}`
    if (!groups.has(time)) groups.set(time, [])
    groups.get(time).push(t(weekdays[weekday]))
  }
  return Array.from(groups, ([time, days]) => `${days.join(', ')} ${time}`).join(' · ')
}

const inputClass = 'mt-2 h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-hover focus:ring-4 focus:ring-brand-hover/45'

export const PotentialCandidateConvertModal = ({ candidate, getApiErrorMessage, onClose, onConverted }) => {
  const { t } = useTranslation()
  const [classes, setClasses] = useState(null)
  const [error, setError] = useState('')
  const { register, watch, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: { enrolledAt: dayjs().format('YYYY-MM-DD'), email: candidate.email || '' },
  })
  const classId = watch('classId')
  const selected = classes?.find((item) => item.id === classId)

  useEffect(() => {
    const controller = new AbortController()
    getPotentialCandidateClassOptions(candidate.id, controller.signal)
      .then(setClasses)
      .catch((err) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(err, t('Không thể tải danh sách lớp học.'), t))
      })
    return () => controller.abort()
  }, [candidate.id, getApiErrorMessage, t])

  const submit = async (form) => {
    if (!selected || selected.occupied >= selected.maxSize) return
    setError('')
    try {
      const student = await convertPotentialCandidate(candidate.id, form)
      onConverted(student)
    } catch (err) {
      setError(getApiErrorMessage(err, t('Không thể chuyển ứng viên thành học viên.'), t))
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-navy/20 p-4">
      <button className="absolute inset-0 cursor-default" type="button" disabled={isSubmitting} onClick={onClose} aria-label={t('Đóng')} />
      <form role="dialog" aria-modal="true" aria-labelledby="convert-title" onSubmit={handleSubmit(submit)}
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 id="convert-title" className="text-xl font-semibold text-brand-navy">{t('Chuyển thành học viên')}</h2>
            <p className="mt-1 text-sm font-bold text-brand-ink">{candidate.name}</p>
          </div>
          <Button variant="ghost" type="button" disabled={isSubmitting} onClick={onClose} aria-label={t('Đóng')}><X size={18} /></Button>
        </div>
        <div className="space-y-4 overflow-y-auto p-5 text-sm text-slate-700">
          <fieldset disabled={isSubmitting}>
            <legend className="mb-2 font-semibold">{t('Lớp học')} <span className="text-rose-700">*</span></legend>
            {!classes && !error && <p>{t('Đang tải danh sách lớp học...')}</p>}
            {classes?.length === 0 && <p>{t('Chi nhánh chưa có lớp đang nhận học viên.')}</p>}
            <div className="max-h-56 space-y-2 overflow-y-auto">
              {classes?.map((item) => {
                const full = item.occupied >= item.maxSize
                return (
                  <label key={item.id} className={`flex gap-3 rounded-lg border border-slate-200 p-3 has-checked:border-brand has-checked:bg-brand-soft ${full ? 'cursor-not-allowed text-slate-600' : 'cursor-pointer'}`}>
                    <input type="radio" className="accent-brand" value={item.id} disabled={full} required {...register('classId')} />
                    <span>
                      <strong>{item.courseName} · {item.name} · {item.occupied}/{item.maxSize} {full && t('(đã đủ)')}</strong>
                      <span className="block">{formatSchedule(item.weeklySchedule, t)}</span>
                      <span>{dayjs(item.startDate).format('DD/MM/YYYY')}–{dayjs(item.endDate).format('DD/MM/YYYY')}</span>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          {selected && (
            <div className="space-y-1 rounded-lg bg-slate-50 p-3">
              <p><strong>{selected.name}</strong> · {formatSchedule(selected.weeklySchedule, t)}</p>
              {!!selected.nextSessions.length && (
                <p>{t('Buổi học sắp tới')}: {selected.nextSessions.map(({ startAt, endAt }) =>
                  `${dayjs(startAt).format('DD/MM HH:mm')}–${dayjs(endAt).format('HH:mm')}`).join(' · ')}</p>
              )}
            </div>
          )}
          <label className="block">
            <span className="font-semibold">{t('Ngày nhập học')} <span className="text-rose-700">*</span></span>
            <input type="date" className={inputClass} required readOnly={isSubmitting} {...register('enrolledAt')} />
          </label>
          <label className="block">
            <span className="font-semibold">{t('Email đăng nhập của học sinh')} <span className="text-rose-700">*</span></span>
            <input type="email" className={inputClass} required pattern=".+@.+[.].+" readOnly={isSubmitting} {...register('email')} />
            <span className="mt-1 block text-xs text-slate-600">{t('Mật khẩu ban đầu: 123456')}</span>
          </label>
        </div>
        {error && <p role="alert" className="px-5 pb-3 text-sm font-semibold text-rose-700">{error}</p>}
        <div className="flex justify-end gap-2 border-t border-slate-200 px-5 py-4">
          <Button variant="secondary" type="button" disabled={isSubmitting} onClick={onClose}>{t('Hủy')}</Button>
          <Button type="submit" disabled={isSubmitting || !selected || selected.occupied >= selected.maxSize}>
            {isSubmitting ? t('Đang lưu...') : t('Chuyển thành học viên')}
          </Button>
        </div>
      </form>
    </div>
  )
}
