"use client";

import { usePathname } from "next/navigation";

/**
 * `usePathname()` with the homepage always spelled "/".
 *
 * When Vercel regenerates the static homepage, the server sees its path as
 * "/index" while the browser sees "/". Anything that marks the current page from
 * the raw value then renders differently on each side, and React reports a
 * hydration error.
 */
export function useRoutePath() {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
