    import { AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react";

const AlertCard = ({ alert }) => {
  const alertStyles = {
    info: {
      icon: Info,
      container: "border-blue-200 bg-blue-50",
      iconColor: "text-blue-600",
    },
    warning: {
      icon: AlertTriangle,
      container: "border-yellow-200 bg-yellow-50",
      iconColor: "text-yellow-600",
    },
    success: {
      icon: CheckCircle,
      container: "border-green-200 bg-green-50",
      iconColor: "text-green-600",
    },
    error: {
      icon: XCircle,
      container: "border-red-200 bg-red-50",
      iconColor: "text-red-600",
    },
  };

  const type = alert?.type || "info";

  const currentStyle = alertStyles[type] || alertStyles.info;
  const Icon = currentStyle.icon;

  return (
    <div
      className={`flex items-start gap-4 rounded-xl border p-4 ${currentStyle.container}`}
    >
      <div className={currentStyle.iconColor}>
        <Icon size={22} />
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-semibold text-gray-800">
              {alert?.title || "Alert"}
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              {alert?.message || "No message available."}
            </p>
          </div>

          {!alert?.read && (
            <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
          )}
        </div>

        {alert?.createdAt && (
          <p className="mt-3 text-xs text-gray-500">
            {new Date(alert.createdAt).toLocaleString("en-IN")}
          </p>
        )}
      </div>
    </div>
  );
};

export default AlertCard;