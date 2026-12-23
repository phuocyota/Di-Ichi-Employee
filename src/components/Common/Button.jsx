export const Button = ({ children, className = '', variant = 'primary', ...props }) => {
  const variants = {
    primary: 'bg-brand text-brand-navy enabled:hover:bg-brand-hover',
    secondary: 'border border-slate-300 bg-white text-brand-navy enabled:hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-brand-soft hover:text-brand-ink',
  }

  return (
    <button
      className={`inline-flex min-h-10 pointer-coarse:min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600 disabled:border-slate-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
