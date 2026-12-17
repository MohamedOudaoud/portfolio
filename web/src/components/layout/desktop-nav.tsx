"use client";

import { useMemo } from "react";
import { Link } from "@/i18n/navigation";
import type { NavItem } from "./mobile-nav";
import { useActiveSection } from "./use-active-section";

type DesktopNavProps = { items: NavItem[]; label: string };

/** Section links shown from the `md` breakpoint, with the current section highlighted. */
export function DesktopNav({ items, label }: DesktopNavProps) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const active = useActiveSection(ids);

  return (
    <nav aria-label={label} className="hidden md:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              transitionTypes={["nav-back"]}
              aria-current={active === item.id ? "location" : undefined}
              className="flex min-h-11 items-center px-3 text-small text-muted transition-colors hover:text-foreground aria-[current=location]:text-foreground"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
