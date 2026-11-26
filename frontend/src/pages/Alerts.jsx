
import {
  Bell,
  CheckCheck,
  AlertTriangle,
  CircleAlert,
} from "lucide-react";

import AlertCard from "../components/alerts/AlertCard";
import { useAlerts } from "../context/AlertContext";

const Alerts = () => {
  const {
    alerts,
    unreadAlerts,
    markAllAsRead,
  } = useAlerts();

  const warningAlerts = alerts.filter(
    (alert) => alert.type === "warning"
  ).length;

  const criticalAlerts = alerts.filter(
    (alert) => alert.type === "error"
  ).length;

  return (
    <div className="mx-auto max-w-[1600px] space-y-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            Monitoring Center
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Alerts & Notifications
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Stay informed about important project risks, delays,
            progress updates, and project notifications.
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          disabled={unreadAlerts === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={18} />
          Mark All as Read
        </button>
      </div>

      {/* Alert Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {/* Total Alerts */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Alerts
              </p>

              <p className="mt-2 text-3xl font-semibold text-slate-900">
                {alerts.length}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Monitoring notifications
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bell size={21} />
            </div>
          </div>
        </div>

        {/* Unread Alerts */}
        <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5 transition hover:shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">
                Unread Alerts
              </p>

              <p className="mt-2 text-3xl font-semibold text-blue-700">
                {unreadAlerts}
              </p>

              <p className="mt-2 text-xs text-blue-500">
                Requires your attention
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Bell size={21} />
            </div>
          </div>
        </div>

        {/* Warnings */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5 transition hover:shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600">
                Warnings
              </p>

              <p className="mt-2 text-3xl font-semibold text-amber-700">
                {warningAlerts}
              </p>

              <p className="mt-2 text-xs text-amber-500">
                Important project updates
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <AlertTriangle size={21} />
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5 transition hover:shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-rose-600">
                Critical Alerts
              </p>

              <p className="mt-2 text-3xl font-semibold text-rose-700">
                {criticalAlerts}
              </p>

              <p className="mt-2 text-xs text-rose-500">
                Requires immediate action
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <CircleAlert size={21} />
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Alerts
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest notifications generated automatically from project data.
            </p>
          </div>

          {unreadAlerts > 0 && (
            <div className="flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              {unreadAlerts} unread
            </div>
          )}
        </div>

        {/* Alerts */}
        <div className="space-y-4">
          {alerts.length > 0 ? (
            alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell
                size={40}
                className="text-slate-300"
              />

              <p className="mt-4 font-medium text-slate-600">
                No alerts available
              </p>

              <p className="mt-1 text-sm text-slate-400">
                You're all caught up!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Alerts;
