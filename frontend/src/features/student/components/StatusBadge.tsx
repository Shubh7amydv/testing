import type { AdmissionStatus } from "../types/addmission.types";

const config: Record<AdmissionStatus, string> = {
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending:  "bg-amber-50 text-amber-700 border-amber-200",
  Rejected: "bg-red-50 text-red-600 border-red-200",
};

const StatusBadge = ({ status }: { status: AdmissionStatus }) => (
  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${config[status]}`}>
    {status}
  </span>
);

export default StatusBadge;