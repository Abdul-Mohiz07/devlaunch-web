import type { ReactNode } from "react";

/**
 * Re-mounts on navigation, which gives every route a short, readable
 * entrance fade. The CSS animation is disabled for `prefers-reduced-motion`.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="anim-page-in">{children}</div>;
}
