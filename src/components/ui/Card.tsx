import clsx from "clsx";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  subtle?: boolean;
};

export default function Card({ subtle = false, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-white/60 bg-white/90 p-6 shadow-soft",
        subtle && "bg-white/70",
        className
      )}
      {...props}
    />
  );
}
