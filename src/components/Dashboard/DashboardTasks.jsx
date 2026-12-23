import { useTranslation } from 'react-i18next'
import { Card } from '../Common/Card.jsx'
import { translateStatic } from '../../i18n/translateStatic.js'

export const DashboardTasks = ({ tasks }) => {
  const { t } = useTranslation()

  return (
    <Card>
      <h2 className="text-lg font-semibold text-brand-navy">{t('Công việc hôm nay')}</h2>
      <div className="mt-3 divide-y divide-slate-200">
        {tasks.map((task) => (
          <label key={task.id} className="flex items-center gap-3 py-3 text-sm font-medium text-slate-700">
            <input className="h-4 w-4 rounded border-slate-300 accent-brand" type="checkbox" />
            {translateStatic(t, task.content)}
          </label>
        ))}
      </div>
    </Card>
  )
}
