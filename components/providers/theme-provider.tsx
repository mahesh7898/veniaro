"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * Wraps next-themes. This provider is mounted by the **root** layout, so it is
 * live on the paper V2 routes as well as the legacy dark page — which is why
 * `enableColorScheme` is off.
 *
 * With it on (the default), next-themes writes `style="color-scheme: dark"`
 * onto `<html>` from its pre-hydration script and again from its effect. An
 * inline style beats a `<meta name="color-scheme">`, so the `colorScheme:
 * "light"` that `app/(site)/layout.tsx` declares was being overridden on every
 * V2 page: dark scrollbars, dark-rendered native inputs and autofill on the
 * project form, dark `<select>` popups — on an off-white site. Both route
 * groups already declare their own scheme through `viewport` ((site) light,
 * (legacy) dark), so nothing is lost by turning this off, and Next emits the
 * correct meta per group.
 *
 * The `dark` class it still adds to `<html>` is inert: nothing in the repo
 * reads `.dark` or a `dark:` variant. The whole provider goes away with the
 * legacy tree, along with the next-themes dependency.
 */
export function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      forcedTheme="dark"
      enableColorScheme={false}
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
