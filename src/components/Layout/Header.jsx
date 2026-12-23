import { Menu, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../Common/LanguageSwitcher.jsx'
import { NotificationCenter } from '../Notifications/NotificationCenter.jsx'
import { headerEmployee } from '../../datas/appStaticData.js'
import { getAuthSession } from '../../services/authSession.js'

export const Header = ({ onMenu }) => {
  const { t } = useTranslation()
  const session = getAuthSession()
  const employeeName = session?.fullName || t(headerEmployee.name)
  const employeeRole = session?.userType?.replaceAll('_', ' ') || headerEmployee.role

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-3 lg:px-6">
      <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-300 text-brand-navy hover:bg-slate-50 lg:hidden"
          onClick={onMenu}
          type="button"
          aria-label={t('Mở menu')}
        >
          <Menu size={23} strokeWidth={2.6} />
        </button>

        <div className="hidden min-w-0 lg:block">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Di-Ichi Employee</p>
          <h1 className="truncate text-xl font-semibold text-brand-navy">{t('Chào mừng quay lại, {{name}}', { name: employeeName })}</h1>
        </div>

        <label className="relative ml-auto hidden min-w-0 max-w-sm flex-1 md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input
            className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-sm font-medium text-slate-700 outline-none transition placeholder:text-slate-600 focus:border-brand-hover focus:bg-white focus:ring-4 focus:ring-brand-hover/45"
            placeholder={t('Tìm công việc, thông báo, tài liệu...')}
          />
        </label>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <LanguageSwitcher className="hidden sm:inline-flex" showLabel={false} />
        <NotificationCenter />

        <button className="flex min-h-12 items-center gap-3 rounded-xl bg-white px-2 py-1.5 transition hover:bg-brand-soft">
          <img className="h-9 w-9 rounded-xl object-cover ring-2 ring-slate-200" src={headerEmployee.avatar} alt={employeeName} />
          <div className="hidden max-w-40 text-left sm:block">
            <p className="truncate text-sm font-semibold text-brand-navy">{employeeName}</p>
            <p className="truncate text-xs font-medium text-slate-600">{employeeRole}</p>
          </div>
        </button>
      </div>
      </div>
    </header>
  )
}
