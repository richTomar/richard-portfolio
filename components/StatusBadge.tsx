import type { ProjectStatus } from "@/lib/types";

const statusMap: Record<ProjectStatus, { label: string; className: string }> = {
  live: {
    label: "Live",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  completed: {
    label: "Completed",
    className: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  },
  "in-development": {
    label: "In Development",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, className } = statusMap[status];
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] font-medium leading-none ${className}`}
    >
      {label}
    </span>
  );
}
