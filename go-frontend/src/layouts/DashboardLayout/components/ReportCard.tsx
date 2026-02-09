import React from "react";

interface ReportCardProps {
  id: string;
  title: string;
  customer?: string;
  asset: string;
  location?: string;
  status: "Urgent" | "Scheduled" | "Warning" | "Maintenance" | "Completed";
  timeAgo?: string;
  onAction?: () => void;
}

const statusStyles: Record<
  ReportCardProps["status"],
  { color: string; bg: string }
> = {
  Urgent: { color: "text-red-600", bg: "bg-red-100" },
  Scheduled: { color: "text-orange-600", bg: "bg-orange-100" },
  Warning: { color: "text-yellow-600", bg: "bg-yellow-100" },
  Maintenance: { color: "text-blue-600", bg: "bg-blue-100" },
  Completed: { color: "text-green-600", bg: "bg-green-100" },
};

const ReportCard: React.FC<ReportCardProps> = ({
  id,
  title,
  customer,
  asset,
  location,
  status,
  timeAgo,
  onAction,
}) => {
  const { color, bg } = statusStyles[status];

  return (
    <div className="flex justify-between items-start bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
      <div>
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              color === "text-red-600"
                ? "bg-red-500"
                : color === "text-orange-600"
                ? "bg-orange-500"
                : color === "text-yellow-600"
                ? "bg-yellow-500"
                : color === "text-blue-600"
                ? "bg-blue-500"
                : "bg-green-500"
            }`}
          ></span>
          <h2 className="font-semibold text-gray-800">
            #{id} - {title}
          </h2>
        </div>

        <p className="text-sm text-gray-600 mt-1">
          {customer && (
            <>
              Customer: <span className="font-medium">{customer}</span> |{" "}
            </>
          )}
          Asset: <span className="font-medium">{asset}</span>
          {location && (
            <>
              {" "}
              | Location: <span className="font-medium">{location}</span>
            </>
          )}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded ${bg} ${color}`}
          >
            {status}
          </span>
          {timeAgo && (
            <span className="text-xs text-gray-500">{timeAgo}</span>
          )}
        </div>
      </div>

      <button
        onClick={onAction}
        className={`${
          status === "Completed"
            ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
            : "bg-sky-500 text-white hover:bg-sky-600"
        } px-4 py-2 rounded-md text-sm font-medium`}
      >
        {status === "Completed" ? "View Details" : "Go to Update"}
      </button>
    </div>
  );
};

export default ReportCard;
