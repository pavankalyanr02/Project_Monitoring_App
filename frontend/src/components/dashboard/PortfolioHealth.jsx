
import {
  HeartPulse,
  TrendingUp,
  TriangleAlert,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const PortfolioHealth = ({ projects = [] }) => {
  const totalProjects = projects.length;

  if (totalProjects === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
            <HeartPulse size={22} className="text-blue-700" />
          </div>

          <div>
            <h3 className="font-bold text-[#172B4D]">
              Portfolio Health
            </h3>

            <p className="text-sm text-slate-500">
              Add projects to calculate portfolio health.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const averageProgress =
    projects.reduce(
      (total, project) =>
        total + Number(project.progress || 0),
      0
    ) / totalProjects;

  const completedProjects =
    projects.filter(
      (project) => project.status === "Completed"
    ).length;

  const delayedProjects =
    projects.filter(
      (project) => project.status === "Delayed"
    ).length;

  const highRiskProjects =
    projects.filter(
      (project) =>
        project.riskLevel === "High" ||
        project.riskLevel === "Critical"
    ).length;

  /*
    Health Score Calculation

    Progress: 40 points
    Completed projects: 25 points
    Risk management: 20 points
    Project schedule: 15 points
  */

  const progressScore =
    (averageProgress / 100) * 40;

  const completionScore =
    (completedProjects / totalProjects) * 25;

  const riskScore =
    Math.max(
      0,
      20 -
        (highRiskProjects / totalProjects) * 20
    );

  const scheduleScore =
    Math.max(
      0,
      15 -
        (delayedProjects / totalProjects) * 15
    );

  const healthScore = Math.round(
    progressScore +
      completionScore +
      riskScore +
      scheduleScore
  );

  let healthStatus = "Excellent";
  let statusColor = "text-emerald-700";
  let statusBackground = "bg-emerald-50";
  let progressColor = "#10b981";

  if (healthScore < 85) {
    healthStatus = "Good";
    statusColor = "text-blue-700";
    statusBackground = "bg-blue-50";
    progressColor = "#2563eb";
  }

  if (healthScore < 70) {
    healthStatus = "Needs Attention";
    statusColor = "text-amber-700";
    statusBackground = "bg-amber-50";
    progressColor = "#f59e0b";
  }

  if (healthScore < 50) {
    healthStatus = "Critical";
    statusColor = "text-rose-700";
    statusBackground = "bg-rose-50";
    progressColor = "#ef4444";
  }

  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset =
    circumference -
    (healthScore / 100) * circumference;

  const metrics = [
    {
      label: "Average Progress",
      value: `${Math.round(averageProgress)}%`,
      icon: TrendingUp,
      iconStyle: "bg-blue-50 text-blue-700",
    },
    {
      label: "Completed",
      value: `${completedProjects} Projects`,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "High Risk",
      value: `${highRiskProjects} Projects`,
      icon: TriangleAlert,
      iconStyle: "bg-rose-50 text-rose-700",
    },
    {
      label: "Delayed",
      value: `${delayedProjects} Projects`,
      icon: Clock3,
      iconStyle: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
            <HeartPulse size={22} className="text-blue-700" />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#172B4D]">
              Portfolio Health
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Overall project portfolio performance
            </p>
          </div>
        </div>

        <div
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusBackground} ${statusColor}`}
        >
          {healthStatus}
        </div>
      </div>

      {/* Main Score */}
      <div className="mt-8 flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-12">

        {/* Circular Score */}
        <div className="relative h-48 w-48 shrink-0">
          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 180 180"
          >
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              strokeWidth="12"
            />

            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="transparent"
              stroke={progressColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition: "stroke-dashoffset 0.8s ease",
              }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold tracking-tight text-[#172B4D]">
              {healthScore}
            </span>

            <span className="mt-1 text-[11px] font-bold tracking-[0.15em] text-slate-400">
              HEALTH SCORE
            </span>
          </div>
        </div>

        {/* Score Details */}
        <div className="grid w-full gap-3 sm:grid-cols-2">
          {metrics.map((metric) => {
            const Icon = metric.icon;

            return (
              <div
                key={metric.label}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition-colors hover:bg-slate-100"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${metric.iconStyle}`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">
                    {metric.label}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#172B4D]">
                    {metric.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-7 border-t border-slate-100 pt-4">
        <p className="text-sm leading-6 text-slate-500">
          Portfolio health is calculated using project progress,
          completion rate, risk levels, and delayed projects.
        </p>
      </div>
    </div>
  );
};

export default PortfolioHealth;
