const StatCard = ({
  title,
  value,
  icon: Icon,
  color = "blue",
  subtitle,
}) => {
  const colorClasses = {
    blue: {
      icon: "bg-blue-50 text-blue-600",
      border: "border-t-blue-600",
    },

    violet: {
      icon: "bg-violet-50 text-violet-600",
      border: "border-t-violet-600",
    },

    green: {
      icon: "bg-emerald-50 text-emerald-600",
      border: "border-t-emerald-600",
    },

    amber: {
      icon: "bg-amber-50 text-amber-600",
      border: "border-t-amber-500",
    },

    rose: {
      icon: "bg-rose-50 text-rose-600",
      border: "border-t-rose-600",
    },
  };

  const theme = colorClasses[color] || colorClasses.blue;

  return (
    <div
      className={`rounded-lg border border-slate-200 border-t-[3px] bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${theme.border}`}
    >
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-600">
            {title}
          </p>

          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>

          {subtitle && (
            <p className="mt-2 text-sm text-slate-500">
              {subtitle}
            </p>
          )}
        </div>

        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${theme.icon}`}
          >
            <Icon size={21} strokeWidth={1.8} />
          </div>
        )}

      </div>
    </div>
  );
};

export default StatCard;