import type { ReactNode } from "react";

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function AdminNotice({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "error" | "warning";
  children: ReactNode;
}) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    error: "border-red-200 bg-red-50 text-red-700",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
  };

  return (
    <div
      className={`rounded-2xl border px-4 py-3 text-sm leading-relaxed ${styles[tone]}`}
    >
      {children}
    </div>
  );
}

export function AdminCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {children}
    </div>
  );
}

export function adminButtonClasses(
  variant: "primary" | "secondary" | "danger" = "primary",
) {
  const styles = {
    primary:
      "bg-brand-800 text-white hover:bg-brand-900 focus-visible:outline-brand-600",
    secondary:
      "border border-slate-300 bg-white text-brand-900 hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-brand-600",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-500",
  };

  return `inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${styles[variant]}`;
}
