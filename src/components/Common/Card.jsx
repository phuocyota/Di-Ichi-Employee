export const Card = ({ children, className = '' }) => (
  <section className={`rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-card ${className}`}>
    {children}
  </section>
)
