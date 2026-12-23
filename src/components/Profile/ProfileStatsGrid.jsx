import { Card } from '../Common/Card.jsx'

export const ProfileStatsGrid = ({ stats }) => (
  <div className="grid gap-4 md:grid-cols-4">
    {stats.map((item) => (
      <Card key={item.label}>
        <p className="text-sm font-medium text-slate-600">{item.label}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-navy">{item.value}</p>
      </Card>
    ))}
  </div>
)
