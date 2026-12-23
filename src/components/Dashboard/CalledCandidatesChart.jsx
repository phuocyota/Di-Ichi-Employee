import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useTranslation } from 'react-i18next'
import { Badge } from '../Common/Badge.jsx'
import { Card } from '../Common/Card.jsx'

export const CalledCandidatesChart = ({ data, todayIncrease = 0 }) => {
  const { t } = useTranslation()

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-brand-navy">{t('Biểu đồ ứng viên đã gọi')}</h2>
          <p className="text-sm text-slate-600">{t('Số ứng viên đã được gọi theo tháng.')}</p>
        </div>
        <Badge tone="green">+{todayIncrease}</Badge>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid stroke="var(--color-slate-200)" strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip />
            <Area dataKey="value" stroke="var(--color-brand-ink)" strokeWidth={3} fill="var(--color-slate-100)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
