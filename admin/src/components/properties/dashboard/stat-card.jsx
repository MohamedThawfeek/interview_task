const StatCard = ({ icon: Icon, label, value, detail, color }) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-950">
          {value}
        </p>
        <p className="mt-2 text-xs text-slate-400">{detail}</p>
      </div>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl ${color}`}
      >
        <Icon aria-hidden="true" className="size-5" />
      </span>
    </div>
  </article>
);

export default StatCard;
