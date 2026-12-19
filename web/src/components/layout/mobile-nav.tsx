"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useActiveSection } from "./use-active-section";

export type NavItem = { id: string; href: string; label: string };

type MobileNavProps = {
  items: NavItem[];
  navLabel: string;
  openLabel: string;
  closeLabel: string;
};

/** Hamburger menu shown below the `md` breakpoint. Labels arrive translated from the server. */
export function MobileNav({ items, navLabel, openLabel, closeLabel }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const active = useActiveSection(ids);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // The focused link is about to be hidden: hand focus back to the toggle.
      if (panelRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>

      <nav
        ref={panelRef}
        id={panelId}
        aria-label={navLabel}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background"
      >
        <ul className="mx-auto flex max-w-5xl flex-col px-5 py-3 sm:px-8">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                transitionTypes={["nav-back"]}
                aria-current={active === item.id ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-12 items-center rounded-control px-2 text-body text-muted",
                  "transition-colors hover:text-foreground aria-[current=location]:text-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
