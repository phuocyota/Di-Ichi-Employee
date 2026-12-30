import { api } from './api.js'

const base = '/shift-reports/me'
const reportPath = (id) => `${base}/${encodeURIComponent(id)}`
const unwrap = (response) => response.data?.data ?? response.data

export const getShiftReportOptions = async (signal) => unwrap(await api.get(`${base}/options`, { signal }))

export const getMyShiftReports = async (page, signal) =>
  unwrap(await api.get(base, { params: { page, size: 20 }, signal }))

export const getMyShiftReport = async (id, signal) => unwrap(await api.get(reportPath(id), { signal }))

export const saveShiftReport = async ({ id, version }, input) =>
  unwrap(id ? await api.put(reportPath(id), { ...input, version }) : await api.post(base, input))

export const submitShiftReport = async (id, version) =>
  unwrap(await api.post(`${reportPath(id)}/submit`, { version }))
