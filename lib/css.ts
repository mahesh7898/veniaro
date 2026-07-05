import type { CSSProperties } from "react";

/**
 * Type-safe CSS custom-property style object. Lets components set
 * `--vn-*` variables inline without the `["--x" as string]` cast that
 * TypeScript otherwise forces on `CSSProperties`.
 *
 * @example
 * <div style={cssVars({ "--vn-accent": "var(--vn-violet)" })} />
 */
export function cssVars(
  vars: Record<`--${string}`, string | number>,
): CSSProperties {
  return vars as CSSProperties;
}
