import RiskChart from "../components/risk/RiskChart";
import RiskBadge from "../components/risk/RiskBadge";
import { useProjects } from "../context/ProjectContext";

const RiskAnalysis = () => {
  const { projects } = useProjects();

  const riskData = [
    {
      name: "Low",
      value: projects.filter(
        (project) => project.riskLevel === "Low"
      ).length,
    },
    {
      name: "Medium",
      value: projects.filter(
        (project) => project.riskLevel === "Medium"
      ).length,
    },
    {
      name: "High",
      value: projects.filter(
        (project) => project.riskLevel === "High"
      ).length,
    },
    {
      name: "Critical",
      value: projects.filter(
        (project) => project.riskLevel === "Critical"
      ).length,
    },
  ];

  const highRiskProjects = projects.filter(
    (project) =>
      project.riskLevel === "High" ||
      project.riskLevel === "Critical"
  );

  const totalProjects = projects.length;

  const highRiskCount = highRiskProjects.length;

  const criticalProjects = projects.filter(
    (project) => project.riskLevel === "Critical"
  ).length;

  return (
    <div className="mx-auto max-w-[1600px] space-y-8">

      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-500">
          Risk Intelligence
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
          Risk Analysis
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Analyze project risks and identify projects that require
          immediate attention.
        </p>
      </div>

      {/* Risk Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Projects
          </p>

          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {totalProjects}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Projects currently monitored
          </p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-green-50/40 p-5">
          <p className="text-sm font-medium text-green-600">
            Low Risk
          </p>

          <p className="mt-2 text-3xl font-semibold text-green-700">
            {riskData.find(
              (risk) => risk.name === "Low"
            )?.value || 0}
          </p>

          <p className="mt-2 text-xs text-green-500">
            Projects operating normally
          </p>
        </div>

        <div className="rounded-2xl border border-orange-100 bg-orange-50/40 p-5">
          <p className="text-sm font-medium text-orange-600">
            High Risk
          </p>

          <p className="mt-2 text-3xl font-semibold text-orange-700">
            {highRiskCount}
          </p>

          <p className="mt-2 text-xs text-orange-500">
            High and critical risk projects
          </p>
        </div>

        <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5">
          <p className="text-sm font-medium text-rose-600">
            Critical
          </p>

          <p className="mt-2 text-3xl font-semibold text-rose-700">
            {criticalProjects}
          </p>

          <p className="mt-2 text-xs text-rose-500">
            Requires immediate action
          </p>
        </div>

      </div>

      {/* Risk Chart */}
      <RiskChart data={riskData} />

      {/* Projects Requiring Attention */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Projects Requiring Attention
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Projects currently marked as high or critical risk.
          </p>
        </div>

        <div className="divide-y divide-slate-100">

          {highRiskProjects.length > 0 ? (

            highRiskProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
              >

                <div>
                  <h3 className="font-semibold text-slate-800">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Progress: {project.progress}% • Status:{" "}
                    {project.status}
                  </p>
                </div>

                <RiskBadge
                  riskLevel={project.riskLevel}
                />

              </div>
            ))

          ) : (

            <div className="py-10 text-center text-slate-500">
              No high-risk projects found.
            </div>

          )}

        </div>

      </section>

    </div>
  );
};

export default RiskAnalysis;