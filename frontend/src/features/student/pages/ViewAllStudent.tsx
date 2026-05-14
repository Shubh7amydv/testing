import { useState } from "react";
import { Search, RotateCcw,CreditCard, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAdmissionFilters } from "../hooks/useAddmissionFilters";
import StatusBadge from "../components/StatusBadge";
import type { Admission, AdmissionStatus, StudentType } from "../types/addmission.types";

const CLASS_OPTIONS = [
  "Class 1","Class 2","Class 3","Class 4","Class 5",
  "Class 6","Class 7","Class 8","Class 9","Class 10",
];

const PAGE_SIZE = 6;

// ─── Student Row ─────────────────────────────────────────────────────────────

const StudentRow = ({
  admission,
  
  onIssueIdCard,
}: {
  admission: Admission;

  onIssueIdCard: (a: Admission) => void;
}) => {
  return (
    <tr
      style={{ borderBottom: "1px solid #e2e8f0" }}
      className="group transition-colors hover:bg-slate-50"
    >
      <td className="px-4 py-2">
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-slate-800 whitespace-nowrap">
            {admission.first_name} {admission.last_name}
          </p>
          <p className="text-xs text-slate-400">{admission.admission_no}</p>
        </div>
      </td>

      <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{admission.admission_class}</td>
      <td className="px-4 py-3 text-sm text-slate-500">{admission.gender}</td>
      <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{admission.father_name}</td>
      <td className="px-4 py-3 text-sm text-slate-600 font-mono">{admission.phone}</td>

      <td className="px-4 py-3">
        <span
          style={{
            background: admission.student_type === "Transfer" ? "rgba(124,58,237,0.1)" : "#f1f5f9",
            color: admission.student_type === "Transfer" ? "#7c3aed" : "#64748b",
            padding: "2px 10px",
            fontSize: 11,
            fontWeight: 500,
            display: "inline-flex",
          }}
        >
          {admission.student_type}
        </span>
      </td>

      <td className="px-4 py-3">
        <StatusBadge status={admission.status} />
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onIssueIdCard(admission)}
            style={{ background: "var(--brand-primary)" }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition active:scale-95"
          >
            <CreditCard size={12} />
            <span className="hidden sm:inline">IDCard</span>
          </button>

         
        </div>
      </td>
    </tr>
  );
};

// ─── Pagination ───────────────────────────────────────────────────────────────

const Pagination = ({
  total,
  page,
  onPageChange,
}: {
  total: number;
  page: number;
  onPageChange: (p: number) => void;
}) => {
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);

  const pages: (number | "...")[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else if (page <= 3) {
    pages.push(1, 2, 3, 4, "...", totalPages);
  } else if (page >= totalPages - 2) {
    pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
  } else {
    pages.push(1, "...", page - 1, page, page + 1, "...", totalPages);
  }

  const btnBase: React.CSSProperties = {
    height: 30,
    minWidth: 30,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    border: "1px solid #e2e8f0",
    background: "#fff",
    color: "#475569",
    cursor: "pointer",
    padding: "0 6px",
    transition: "all 0.15s",
  };

  const activeBtnStyle: React.CSSProperties = {
    ...btnBase,
    background: "var(--sidebar-active)",
    borderColor: "var(--sidebar-active)",
    color: "#fff",
    fontWeight: 600,
  };

  return (
    <div
      style={{ borderTop: "1px solid #e2e8f0" }}
      className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3"
    >
      <p className="text-xs text-slate-400">
        Showing <span className="font-medium text-slate-600">{total === 0 ? 0 : start}–{end}</span> of{" "}
        <span className="font-medium text-slate-600">{total}</span> students
      </p>

      <div className="flex items-center gap-1">
        <button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          style={{ ...btnBase, opacity: page === 1 ? 0.4 : 1 }}
          className="hover:bg-slate-50"
        >
          <ChevronLeft size={14} />
        </button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`e-${i}`} className="px-1 text-xs text-slate-400">…</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              style={p === page ? activeBtnStyle : btnBase}
              className={p !== page ? "hover:bg-slate-50" : ""}
            >
              {p}
            </button>
          )
        )}

        <button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          style={{ ...btnBase, opacity: page === totalPages ? 0.4 : 1 }}
          className="hover:bg-slate-50"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const ViewAllStudents = () => {
  const navigate = useNavigate();
  const { filters, filtered, hasActiveFilters, updateFilter, resetFilters } =
    useAdmissionFilters();

  const [page, setPage] = useState(1);

  // reset to page 1 whenever filters change
  const handleFilter = <K extends keyof typeof filters>(key: K, value: typeof filters[K]) => {
    updateFilter(key, value);
    setPage(1);
  };

  const paginated: Admission[] = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

 
  const handleIssueIdCard = (a: Admission) => navigate(`/student/admission/${a.id}/id-card`);

  const inputStyle: React.CSSProperties = {
    border: "1px solid #e2e8f0",
    background: "#fff",
    padding: "8px 12px",
    fontSize: 13,
    color: "#334155",
    outline: "none",
    width: "100%",
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">All Students</h1>
          <p className="text-sm text-slate-400 mt-0.5">View and manage student admissions</p>
        </div>

      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2">
        {/* Search */}
        <div className="relative flex-1 min-w-0 sm:min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search name, admission no, phone…"
            value={filters.search}
            onChange={(e) => handleFilter("search", e.target.value)}
            style={{ ...inputStyle, paddingLeft: 34 }}
            onFocus={(e) => (e.target.style.borderColor = "var(--sidebar-active)")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
        </div>

        <select
          value={filters.admission_class}
          onChange={(e) => handleFilter("admission_class", e.target.value)}
          style={{ ...inputStyle, width: "auto", cursor: "pointer" }}
        >
          <option value="">All Classes</option>
          {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
        </select>

        <select
          value={filters.status}
          onChange={(e) => handleFilter("status", e.target.value as AdmissionStatus | "")}
          style={{ ...inputStyle, width: "auto", cursor: "pointer" }}
        >
          <option value="">All Status</option>
          <option>Approved</option>
          <option>Pending</option>
          <option>Rejected</option>
        </select>

        <select
          value={filters.student_type}
          onChange={(e) => handleFilter("student_type", e.target.value as StudentType | "")}
          style={{ ...inputStyle, width: "auto", cursor: "pointer" }}
        >
          <option value="">All Types</option>
          <option>New</option>
          <option>Transfer</option>
        </select>

        {hasActiveFilters && (
          <button
            onClick={() => { resetFilters(); setPage(1); }}
            style={{ border: "1px solid #e2e8f0", background: "#fff", padding: "8px 12px", fontSize: 13, color: "#64748b", cursor: "pointer" }}
            className="flex items-center gap-1.5 hover:text-slate-800 transition whitespace-nowrap"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        )}
      </div>

      {/* Table card */}
      <div style={{ border: "1px solid #e2e8f0", background: "#fff" }}>
        {/* Table meta row */}
        <div
          style={{ borderBottom: "1px solid #e2e8f0" }}
          className="flex items-center justify-between px-4 py-2.5"
        >
          <p className="text-xs text-slate-400">
            <span className="font-semibold text-slate-600">{filtered.length}</span> students
          </p>
        </div>

        {/* Scrollable table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left" style={{ minWidth: 700 }}>
             <thead>
               <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                 {["Student", "Class", "Gender", "Father's Name", "Phone", "Type", "Status", "Actions"].map((h) => (
                   <th
                     key={h}
                     className="px-4 py-3 text-left"
                     style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "#94a3b8" }}
                   >
                     {h}
                   </th>
                 ))}
               </tr>
             </thead>
             <tbody>
               {paginated.length === 0 ? (
                 <tr>
                   <td colSpan={8} className="py-16 text-center text-sm text-slate-400">
                     No students match your filters
                   </td>
                 </tr>
               ) : (
                 paginated.map((admission) => (
                   <StudentRow
                     key={admission.id}
                     admission={admission}
                     onIssueIdCard={handleIssueIdCard}
                   />
                 ))
               )}
             </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination total={filtered.length} page={page} onPageChange={setPage} />
      </div>
    </div>
  );
};

export default ViewAllStudents;