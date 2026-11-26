
const StatCard = ({
  title,
  value,
  icon: Icon,
  color = "blue",
  subtitle,
}) => {
  const colorClasses = {
    blue: {
      icon: "bg-blue-50 text-blue-700",
      border: "border-t-blue-600",
    },

    violet: {
      icon: "bg-indigo-50 text-indigo-700",
      border: "border-t-indigo-600",
    },

    green: {
      icon: "bg-emerald-50 text-emerald-700",
      border: "border-t-emerald-600",
    },

    amber: {
      icon: "bg-amber-50 text-amber-700",
      border: "border-t-amber-500",
    },

    rose: {
      icon: "bg-rose-50 text-rose-700",
      border: "border-t-rose-600",
    },
  };

  const theme = colorClasses[color] || colorClasses.blue;

  return (
    <div
      className={`rounded-xl border border-slate-200 border-t-[3px] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-[#172B4D]">
            {value}
          </p>

          {subtitle && (
            <p className="mt-2 text-xs font-medium text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${theme.icon}`}
          >
            <Icon size={21} strokeWidth={1.9} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
