import { useState } from 'react'
import { X } from 'lucide-react'
import { Badge } from '../Common/Badge.jsx'
import { Button } from '../Common/Button.jsx'

const parseClassSize = (students) => {
  const [current = 0, capacity = 0] = String(students || '0/0').split('/').map((value) => Number(value) || 0)
  return { current, capacity }
}

const emptyStudentForm = { name: '', phone: '', level: '' }

export const CourseDetailModal = ({ classes, course, onAddStudent, onClose }) => {
  const [studentForms, setStudentForms] = useState({})

  if (!course) return null

  const updateStudentForm = (classId, field, value) => {
    setStudentForms((current) => ({
      ...current,
      [classId]: {
        ...emptyStudentForm,
        ...current[classId],
        [field]: value,
      },
    }))
  }

  const handleAddStudent = (classItem) => {
    const student = { ...emptyStudentForm, ...studentForms[classItem.id] }
    onAddStudent(classItem, student)
    setStudentForms((current) => ({ ...current, [classItem.id]: emptyStudentForm }))
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-brand-navy/20 p-4">
      <button className="absolute inset-0 cursor-default" type="button" onClick={onClose} aria-label="Đóng popup chi tiết khóa học" />
      <section className="relative z-10 w-full max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-brand-navy/10">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-sm font-bold text-brand-ink">Chi tiết khóa học</p>
            <h2 className="mt-1 text-xl font-semibold text-brand-navy">{course.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{course.code} - {course.level}</p>
          </div>
          <Button className="shrink-0" variant="ghost" type="button" onClick={onClose} aria-label="Đóng chi tiết">
            <X size={18} />
          </Button>
        </div>

        <div className="max-h-[72vh] overflow-y-auto p-5">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <Info label="Độ tuổi" value={course.age} />
            <Info label="Cấp độ" value={course.level} />
            <Info label="Thời lượng" value={course.duration} />
            <Info label="Học phí" value={course.tuition} />
            <Info label="Chứng chỉ đầu ra" value={course.certificate} className="md:col-span-2" />
            <Info label="Định hướng" value={course.orientation} className="md:col-span-2" />
            <Info label="Số lớp" value={`${classes.length} lớp`} />
          </div>

          <div className="mt-5">
            <h3 className="text-lg font-semibold text-brand-navy">Danh sách lớp của khóa học</h3>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Lớp học</th>
                    <th className="px-4 py-3 font-semibold">Giáo viên</th>
                    <th className="px-4 py-3 font-semibold">Lịch học</th>
                    <th className="px-4 py-3 font-semibold">Sĩ số</th>
                    <th className="px-4 py-3 font-semibold">Phòng</th>
                    {onAddStudent && <th className="px-4 py-3 font-semibold">Thêm học viên</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {classes.length ? classes.map((item) => {
                    const { capacity, current } = parseClassSize(item.students)
                    const hasSeat = current < capacity
                    const studentForm = { ...emptyStudentForm, ...studentForms[item.id] }

                    return (
                      <tr key={item.id} className="hover:bg-brand-soft">
                        <td className="px-4 py-3 font-semibold text-slate-800">{item.name}</td>
                        <td className="px-4 py-3 text-slate-700">{item.teacher}</td>
                        <td className="px-4 py-3 text-slate-700">{item.schedule}</td>
                        <td className="px-4 py-3"><Badge tone={hasSeat ? 'orange' : 'green'}>{item.students}</Badge></td>
                        <td className="px-4 py-3 text-slate-700">{item.room}</td>
                        {onAddStudent && <td className="min-w-72 px-4 py-3">
                          {hasSeat ? (
                            <div className="grid min-w-[520px] gap-2 xl:grid-cols-[1fr_150px_120px_auto]">
                              <input className="h-10 rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-hover focus:ring-4 focus:ring-brand-hover/45" placeholder="Tên học viên" value={studentForm.name} onChange={(event) => updateStudentForm(item.id, 'name', event.target.value)} />
                              <input className="h-10 rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-hover focus:ring-4 focus:ring-brand-hover/45" placeholder="SĐT" value={studentForm.phone} onChange={(event) => updateStudentForm(item.id, 'phone', event.target.value)} />
                              <input className="h-10 rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-hover focus:ring-4 focus:ring-brand-hover/45" placeholder="Trình độ" value={studentForm.level} onChange={(event) => updateStudentForm(item.id, 'level', event.target.value)} />
                              <Button className="h-10 shrink-0" variant="secondary" type="button" onClick={() => handleAddStudent(item)}>Thêm</Button>
                            </div>
                          ) : (
                            <Badge tone="green">Đủ sĩ số</Badge>
                          )}
                        </td>}
                      </tr>
                    )
                  }) : (
                    <tr>
                      <td className="px-4 py-5 text-center font-semibold text-slate-600" colSpan={onAddStudent ? 6 : 5}>Chưa có lớp cho khóa học này</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const Info = ({ className = '', label, value }) => (
  <div className={`rounded-lg border border-slate-200 p-3 ${className}`}>
    <p className="text-xs font-semibold uppercase text-slate-600">{label}</p>
    <p className="mt-1 font-semibold text-slate-800">{value || 'Đang cập nhật'}</p>
  </div>
)
