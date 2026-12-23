export const EnrollmentSteps = ({ steps }) => (
  <div className="grid gap-3 md:grid-cols-5">
    {steps.map((step, index) => (
      <div key={step} className="rounded-2xl border border-slate-200 bg-white p-3">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-sm font-semibold text-brand-navy">{index + 1}</span>
        <p className="mt-3 text-sm font-semibold text-brand-navy">{step}</p>
      </div>
    ))}
  </div>
)
