import { useCallback, useEffect, useState } from 'react'
import { Bell, BellRing, CheckCheck, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { Badge } from '../Common/Badge.jsx'
import { getMyNotifications, markAllNotificationsRead, markNotificationRead } from '../../services/notificationsApi.js'
import { useResourceUpdates } from '../../services/realtime.js'
import { cn } from '../../utils/cn.js'
import { NotificationDetailModal } from './NotificationDetailModal.jsx'

export const NotificationCenter = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [selectedNotification, setSelectedNotification] = useState(null)
  const unreadCount = notifications.filter((item) => item.unread).length

  const loadNotifications = useCallback(async (signal) => {
    try {
      setNotifications(await getMyNotifications(signal))
    } catch {
      // Lỗi tải thông báo không chặn header; lần mở popup sau sẽ thử lại.
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadNotifications(controller.signal)
    return () => controller.abort()
  }, [loadNotifications])

  // Cập nhật chuông thông báo khi có thông báo mới hoặc đã đọc ở tab/thiết bị khác.
  useResourceUpdates(() => loadNotifications(), ['notification', 'workspace', 'appointments', 'potential-candidates', 'work-shifts'])

  const setRead = (ids) =>
    setNotifications((current) => current.map((item) => (!ids || ids.includes(item.id) ? { ...item, unread: false } : item)))

  const markAsRead = async (notification) => {
    if (!notification.unread) return

    setRead([notification.id])
    try {
      await markNotificationRead(notification.id)
    } catch {
      loadNotifications()
    }
  }

  const handleToggle = () => {
    if (!open) loadNotifications()
    setOpen((current) => !current)
  }

  const handleOpenDetail = (notification) => {
    markAsRead(notification)
    setSelectedNotification({ ...notification, unread: false })
    setOpen(false)
  }

  const handleMarkAllAsRead = async () => {
    if (!unreadCount) return

    setRead(null)
    try {
      await markAllNotificationsRead()
    } catch (error) {
      toast.error(error.response?.data?.message || t('Không đánh dấu được thông báo đã đọc.'))
      loadNotifications()
    }
  }

  return (
    <div className="relative">
      <button
        className="relative grid h-11 w-11 place-items-center rounded-xl border border-slate-300 bg-white text-slate-600 transition hover:bg-brand-soft hover:text-brand-ink focus:border-brand-hover focus:outline-none focus:ring-4 focus:ring-brand-hover/45"
        aria-label={t('Thông báo')}
        aria-expanded={open}
        aria-haspopup="dialog"
        type="button"
        onClick={handleToggle}
      >
        <Bell size={19} />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] font-semibold leading-none text-brand-navy ring-2 ring-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <section className="absolute right-0 top-full z-50 mt-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl shadow-brand-navy/10">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-brand-navy">{t('Thông báo')}</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">{t('{{count}} thông báo chưa đọc', { count: unreadCount })}</p>
            </div>
            <button
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-ink transition hover:bg-white"
              type="button"
              onClick={handleMarkAllAsRead}
            >
              <CheckCheck size={14} />
              {t('Đánh dấu đã đọc')}
            </button>
          </div>

          <div className="max-h-[26rem] overflow-y-auto p-2">
            {!notifications.length && (
              <p className="px-3 py-6 text-center text-sm font-semibold text-slate-600">{t('Chưa có thông báo')}</p>
            )}
            {notifications.map((notification) => (
              <button
                key={notification.id}
                className="group flex w-full items-start gap-3 rounded-lg p-3 text-left transition hover:bg-brand-soft"
                type="button"
                onClick={() => handleOpenDetail(notification)}
              >
                <span className={cn(
                  'mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg',
                  notification.unread ? 'bg-brand-tint text-brand-ink' : 'bg-slate-100 text-slate-600',
                )}
                >
                  <BellRing size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="line-clamp-1 text-sm font-semibold text-brand-navy">{t(notification.title)}</span>
                    {notification.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-slate-600">{t(notification.summary)}</span>
                  <span className="mt-2 flex items-center justify-between gap-2">
                    <Badge tone={notification.tone}>{t(notification.category)}</Badge>
                    <span className="text-xs font-bold text-slate-600">{t(notification.time)}</span>
                  </span>
                </span>
                <ChevronRight size={16} className="mt-3 shrink-0 text-slate-300 transition group-hover:text-slate-500" />
              </button>
            ))}
          </div>
        </section>
      )}

      <NotificationDetailModal notification={selectedNotification} onClose={() => setSelectedNotification(null)} />
    </div>
  )
}
