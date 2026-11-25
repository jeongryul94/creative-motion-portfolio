// Adapted from Magic UI BentoGrid (MIT). See THIRD_PARTY_NOTICES.md.
import type { ComponentPropsWithoutRef } from "react";

export function BentoGrid({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`grid grid-cols-1 gap-4 md:grid-cols-3 ${className}`} {...props} />;
}
