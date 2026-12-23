import { useState } from 'react'
import { ChevronDown, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../utils/cn.js'

const languages = [
  { code: 'vi', label: 'VI', title: 'Tiếng Việt' },
  { code: 'en', label: 'EN', title: 'English' },
]

export const LanguageSwitcher = ({ className, showLabel = true }) => {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const activeLanguage = languages.find((language) => language.code === i18n.resolvedLanguage) || languages[0]

  const handleLanguageChange = (language) => {
    i18n.changeLanguage(language)
    setOpen(false)
  }

  return (
    <div
      className={cn('relative inline-flex', className)}
      aria-label={t('Ngôn ngữ')}
    >
      <button
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:bg-brand-soft focus:border-brand-hover focus:outline-none focus:ring-4 focus:ring-brand-hover/45"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t('Đổi ngôn ngữ')}
      >
        <Languages size={18} className="text-slate-600" />
        {showLabel && <span>{t('Ngôn ngữ')}</span>}
        <span className="uppercase text-brand-navy">{activeLanguage.label}</span>
        <ChevronDown size={16} className={cn('text-slate-600 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-full overflow-hidden rounded-xl border border-slate-300 bg-white p-1 shadow-xl shadow-brand-navy/10" role="menu">
          {languages.map((language) => (
            <button
              key={language.code}
              className={cn(
                'flex h-10 w-full items-center justify-between gap-3 rounded-xl px-3 text-sm font-semibold transition',
                i18n.resolvedLanguage === language.code
                  ? 'bg-brand text-brand-navy shadow-sm'
                  : 'text-slate-600 hover:bg-brand-soft hover:text-brand-ink',
              )}
              type="button"
              onClick={() => handleLanguageChange(language.code)}
              aria-label={t(language.title)}
              aria-pressed={i18n.resolvedLanguage === language.code}
              role="menuitem"
            >
              <span>{t(language.title)}</span>
              <span>{language.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
