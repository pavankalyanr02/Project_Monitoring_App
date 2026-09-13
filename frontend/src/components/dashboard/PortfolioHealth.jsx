import {
  HeartPulse,
  TrendingUp,
  TriangleAlert,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const PortfolioHealth = ({ projects }) => {
  const totalProjects = projects.length;

  if (totalProjects === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">
            <HeartPulse
              size={22}
              className="text-slate-500"
            />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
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
      (project) =>
        project.status === "Completed"
    ).length;

  const delayedProjects =
    projects.filter(
      (project) =>
        project.status === "Delayed"
    ).length;

  const highRiskProjects =
    projects.filter(
      (project) =>
        project.riskLevel === "High" ||
        project.riskLevel === "Critical"
    ).length;

  /*
    Health Score Calculation

    Progress contributes:
    40 points

    Completed projects:
    25 points

    Risk management:
    20 points

    Project schedule:
    15 points
  */

  const progressScore =
    (averageProgress / 100) * 40;

  const completionScore =
    (completedProjects / totalProjects) *
    25;

  const riskScore =
    Math.max(
      0,
      20 -
        (highRiskProjects / totalProjects) *
          20
    );

  const scheduleScore =
    Math.max(
      0,
      15 -
        (delayedProjects / totalProjects) *
          15
    );

  const healthScore = Math.round(
    progressScore +
      completionScore +
      riskScore +
      scheduleScore
  );

  let healthStatus = "Excellent";
  let statusColor = "text-emerald-600";
  let statusBackground = "bg-emerald-50";
  let progressColor = "#10b981";

  if (healthScore < 85) {
    healthStatus = "Good";
    statusColor = "text-blue-600";
    statusBackground = "bg-blue-50";
    progressColor = "#3b82f6";
  }

  if (healthScore < 70) {
    healthStatus = "Needs Attention";
    statusColor = "text-amber-600";
    statusBackground = "bg-amber-50";
    progressColor = "#f59e0b";
  }

  if (healthScore < 50) {
    healthStatus = "Critical";
    statusColor = "text-rose-600";
    statusBackground = "bg-rose-50";
    progressColor = "#ef4444";
  }

  const radius = 70;

  const circumference =
    2 * Math.PI * radius;

  const strokeDashoffset =
    circumference -
    (healthScore / 100) *
      circumference;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Header */}

      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-50">

            <HeartPulse
              size={22}
              className="text-violet-600"
            />

          </div>


          <div>

            <h3 className="text-base font-semibold text-slate-800">

              Portfolio Health

            </h3>

            <p className="mt-1 text-sm text-slate-500">

              Overall project portfolio performance

            </p>

          </div>

        </div>


        <div
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBackground} ${statusColor}`}
        >

          {healthStatus}

        </div>

      </div>



      {/* Main Score */}

      <div className="mt-8 flex flex-col items-center justify-center lg:flex-row lg:gap-10">


        {/* Circular Score */}

        <div className="relative h-48 w-48">

          <svg
            className="h-full w-full -rotate-90"
            viewBox="0 0 180 180"
          >

            {/* Background Circle */}

            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              strokeWidth="12"
            />


            {/* Progress Circle */}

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
                transition:
                  "stroke-dashoffset 0.8s ease",
              }}
            />

          </svg>


          {/* Score */}

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <span className="text-4xl font-bold tracking-tight text-slate-800">

              {healthScore}

            </span>

            <span className="mt-1 text-xs font-medium text-slate-400">

              HEALTH SCORE

            </span>

          </div>

        </div>



        {/* Score Details */}

        <div className="mt-7 grid w-full gap-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-1">


          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">

              <TrendingUp
                size={19}
                className="text-blue-600"
              />

            </div>


            <div>

              <p className="text-xs text-slate-500">

                Average Progress

              </p>

              <p className="text-sm font-semibold text-slate-800">

                {Math.round(
                  averageProgress
                )}%

              </p>

            </div>

          </div>



          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">

              <CheckCircle2
                size={19}
                className="text-emerald-600"
              />

            </div>


            <div>

              <p className="text-xs text-slate-500">

                Completed

              </p>

              <p className="text-sm font-semibold text-slate-800">

                {completedProjects} Projects

              </p>

            </div>

          </div>



          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50">

              <TriangleAlert
                size={19}
                className="text-rose-600"
              />

            </div>


            <div>

              <p className="text-xs text-slate-500">

                High Risk

              </p>

              <p className="text-sm font-semibold text-slate-800">

                {highRiskProjects} Projects

              </p>

            </div>

          </div>



          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">

              <Clock3
                size={19}
                className="text-amber-600"
              />

            </div>


            <div>

              <p className="text-xs text-slate-500">

                Delayed

              </p>

              <p className="text-sm font-semibold text-slate-800">

                {delayedProjects} Projects

              </p>

            </div>

          </div>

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