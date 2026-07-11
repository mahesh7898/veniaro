"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PRIMARY_NAV } from "@/constants/nav";
import { useLockBody } from "@/hooks/use-lock-body";
import { EASE_VN } from "@/lib/motion";

/** Full-screen mobile menu built on Radix Dialog (focus trap + ESC handled). */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  useLockBody(open);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          className="grid size-10 place-items-center rounded-md border border-border text-paper md:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </Dialog.Trigger>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-50 bg-ink-900/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount>
              <m.div
                className="fixed inset-x-0 top-0 z-50 flex min-h-[80vh] flex-col bg-ink-800 p-6 md:hidden"
                initial={{ y: "-100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.4, ease: EASE_VN }}
              >
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl text-paper">Veniaro</span>
                  <Dialog.Close
                    className="grid size-10 place-items-center rounded-md border border-border text-paper"
                    aria-label="Close menu"
                  >
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <nav className="mt-12 flex flex-col gap-2">
                  {PRIMARY_NAV.map((item) => (
                    <Dialog.Close asChild key={item.href}>
                      <a
                        href={item.href}
                        className="border-b border-border py-4 font-serif text-3xl text-paper"
                      >
                        {item.label}
                      </a>
                    </Dialog.Close>
                  ))}
                </nav>
                <Dialog.Close asChild>
                  <Button asChild variant="primary" arrow className="mt-auto w-full">
                    <a href="#contact">Book a call</a>
                  </Button>
                </Dialog.Close>
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
