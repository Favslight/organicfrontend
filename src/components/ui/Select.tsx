import clsx from "clsx";
import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export default function Select({ label, className, children, ...props }: SelectProps) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm font-medium text-slate-700">
      {label ? <span className="text-sm">{label}</span> : null}
      <select
        className={clsx(
          "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-ink shadow-sm focus:border-moss focus:outline-none focus:ring-1 focus:ring-moss",
          className
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
