export const suggestions = [
  'Vệ sinh văn phòng',
  'Thắp nhang Ông Địa',
  'Trả lời tin nhắn Zalo, Facebook',
  'Nhắc lịch học viên',
  'Trực văn phòng',
  'Đăng bài Facebook',
  'Tư vấn học viên mới',
  'Kiểm tra phòng học, điện nước cuối ca',
]

export const kpiLabels = {
  sale: {
    newLeads: 'Lead mới nhận',
    contactedLeads: 'Lead đã liên hệ',
    uncontactedLeads: 'Lead chưa liên hệ',
    calls: 'Cuộc gọi',
    messages: 'Tin nhắn đã gửi',
    responses: 'Khách phản hồi',
    interested: 'Khách quan tâm',
    appointments: 'Khách hẹn tư vấn/test',
    visits: 'Khách đến trung tâm',
    registrations: 'Khách đăng ký',
    newStudents: 'Học viên mới',
    revenue: 'Doanh thu trong ca (VND)',
    followUpLeads: 'Lead cần follow-up',
  },
  cskh: {
    caredCustomers: 'Phụ huynh/học viên đã chăm sóc',
    calls: 'Cuộc gọi',
    messages: 'Tin nhắn',
    responses: 'Phụ huynh phản hồi',
    noResponses: 'Phụ huynh chưa phản hồi',
    followUps: 'Trường hợp cần follow-up',
    complaints: 'Phản ánh/khiếu nại',
    resolvedIssues: 'Vấn đề đã xử lý',
    unresolvedIssues: 'Vấn đề chưa xử lý',
    absentStudents: 'Học viên nghỉ/báo nghỉ',
    studentsNeedSupport: 'Học viên cần hỗ trợ',
  },
}

export const selectKpis = (group, values) => Object.fromEntries(
  Object.keys(kpiLabels[group])
    .filter((key) => values[key] != null && String(values[key]).trim() !== '')
    .map((key) => [key, Number(values[key])]),
)

export const newReport = ({ today, department, defaultKpiGroup }) => ({
  workDate: today,
  department,
  shiftCode: '',
  start: '',
  end: '',
  content: {
    kpiGroup: defaultKpiGroup,
    tasks: [],
    kpis: {},
    followUps: [],
    handover: {},
    selfReview: {},
  },
})

export const reportInput = ({ workDate, shiftCode, start, end, department, content }, options) => ({
  workDate,
  shiftCode,
  start,
  end,
  ...(!options.department && { departmentId: department.id }),
  content: {
    ...content,
    tasks: [...content.tasks],
    kpis: selectKpis(content.kpiGroup, content.kpis),
  },
})

export const errorMessage = (error, t) => {
  const data = error.response?.data
  const message = data?.message || data?.error?.message
  return (Array.isArray(message) ? message.join(' ') : message) || t('Không thể xử lý báo cáo. Vui lòng thử lại.')
}
