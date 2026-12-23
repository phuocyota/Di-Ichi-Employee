import { NavLink, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { LogOut } from 'lucide-react'
import logo from '../../assets/logo/LOGO_Diichi.webp'
import { LanguageSwitcher } from '../Common/LanguageSwitcher.jsx'
import { cn } from '../../utils/cn.js'
import { menuItems } from './menu.js'
import { clearAuthSession } from '../../services/authSession.js'

export const Sidebar = ({ open, onClose }) => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleLogout = () => {
    onClose()
    clearAuthSession()
    toast.success(t('Đăng xuất thành công'), {
      description: t('Bạn đã quay về màn hình đăng nhập.'),
    })
    navigate('/login')
  }

  return (
    <>
      <button
        className={cn('fixed inset-0 z-40 bg-brand-navy/45 transition lg:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={onClose}
        aria-label={t('Đóng menu')}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-hidden border-r border-slate-200 bg-white shadow-2xl shadow-brand-navy/10 transition lg:translate-x-0 lg:shadow-none',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="relative border-b border-slate-200 bg-white px-5 py-2">
          <div className="absolute right-4 top-4 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
            Employee
          </div>
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-white">
              <img className="h-14 w-14 object-contain" src={logo} alt="Di-Ichi" />
            </div>
            <div>
              <p className="text-xl font-semibold leading-tight text-brand-navy">Di-Ichi</p>
              <p className="text-xs font-bold text-slate-600">Employee Portal</p>
            </div>
          </div>
          {/* <div className="mt-5 rounded-2xl border border-slate-200 bg-white/80 p-3">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-600">Hôm nay</p>
            <p className="mt-1 text-sm font-semibold text-brand-navy">Sẵn sàng cho module mới</p>
            <div className="mt-3 h-2 rounded-full bg-slate-100">
              <div className="h-2 w-[36%] rounded-full bg-brand" />
            </div>
          </div> */}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'group relative flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium transition',
                    isActive
                      ? 'bg-brand-soft text-brand-ink inset-shadow-[3px_0_0_var(--color-brand)]'
                      : 'text-slate-600 hover:bg-slate-50',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} className="mx-[9px] shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{t(item.label)}</span>
                    {item.badge && (
                      <span className={cn('rounded-full px-2 py-0.5 text-xs font-semibold', isActive ? 'text-brand-ink' : 'bg-slate-100 text-slate-600')}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <LanguageSwitcher className="mb-3 flex w-full sm:hidden" />
          {/* <div className="rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600">
                <Headphones size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-brand-navy">Hỗ trợ nhân viên</p>
                <p className="truncate text-xs text-slate-600">Employee Office</p>
              </div>
            </div>
          </div> */}
          <button
            className="flex min-h-12 w-full items-center rounded-xl px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            onClick={handleLogout}
            type="button"
          >
            <span className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20">
                <LogOut size={18} />
              </span>
              {t('Đăng xuất')}
            </span>
          </button>
        </div>
      </aside>
    </>
  )
}
