// Adapted from shadcn/ui Badge (MIT). See THIRD_PARTY_NOTICES.md.
import type { ComponentProps } from "react";

export function Badge({ className = "", ...props }: ComponentProps<"span">) {
  return <span data-slot="badge" className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-line bg-white/50 px-3 py-1 text-xs font-medium leading-relaxed text-fg/80 ${className}`} {...props} />;
}
