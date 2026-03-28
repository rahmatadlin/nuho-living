"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types/cms";

type Props = {
  settings: SiteSettings;
};

export function Navbar({ settings }: Props) {
  const [open, setOpen] = useState(false);
  useBodyScrollLock(open);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <div className="mx-auto flex h-[100px] max-w-page items-center justify-between px-4 lg:px-10">
        <Link
          href="/"
          className="text-body font-normal tracking-tight text-nuho-black"
          aria-label={settings.siteTitle}
        >
          {settings.logoLabel}
        </Link>

        <nav
          className="hidden items-center gap-12 lg:flex"
          aria-label="Main navigation"
        >
          {settings.nav.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="text-body text-nuho-black transition-colors hover:opacity-70"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          {settings.headerCta && (
            <Button href={settings.headerCta.href}>
              {settings.headerCta.label}
            </Button>
          )}
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-btn border border-nuho-gray lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Menu</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-nuho-gray bg-white lg:hidden ${open ? "block" : "hidden"}`}
      >
        <div className="mx-auto max-w-page px-4 lg:px-10">
          <nav className="flex flex-col gap-4 py-6" aria-label="Mobile">
            {settings.nav.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="text-body text-nuho-black"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {settings.headerCta && (
              <Button
                href={settings.headerCta.href}
                className="w-full max-w-xs justify-center"
              >
                {settings.headerCta.label}
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
