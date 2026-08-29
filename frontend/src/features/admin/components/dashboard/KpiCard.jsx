export default function KpiCard({
  label,
  value,
  subValue,
  icon: Icon,
  colorClass = "text-slate-700",
  bgClass = "bg-slate-50",
  subValueIcon: SubValueIcon,
}) {
  return (
    <div
      className={`${bgClass} rounded-lg border border-slate-200 p-5 flex items-center justify-between gap-3`}
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm text-slate-500 mb-1">{label}</p>
        <p
          className={`text-2xl font-bold ${colorClass} truncate`}
          title={value}
        >
          {value}
        </p>
        {subValue && (
          <span className="flex items-center gap-1">
            <p className="text-xs text-slate-400 mt-1 truncate">{subValue}</p>
            <SubValueIcon
              size={16}
              className={`${colorClass} opacity-60 shrink-0`}
            />
          </span>
        )}
      </div>
      {Icon && (
        <Icon size={24} className={`${colorClass} opacity-60 shrink-0`} />
      )}
    </div>
  );
}
