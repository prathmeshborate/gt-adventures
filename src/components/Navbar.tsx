"use client";

import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import NavigationBrand, { navigationLinks } from "./NavigationBrand";

export default function Navbar() {
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, current) => setSession(current));
    return () => data.subscription.unsubscribe();
  }, []);

  return <SiteHeader key={pathname} pathname={pathname} signedIn={Boolean(session)} />;
}

function SiteHeader({ pathname, signedIn }: { pathname: string; signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const accountHref = signedIn ? "/profile" : "/login";

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={header}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      className="sticky top-0 z-50 border-b border-[#ccd6ca] bg-[#fcfcf7] text-[#16362c] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-[#297054]">
      <div className="mx-auto flex h-16 w-[91%] max-w-[76rem] items-center justify-between lg:h-[4.75rem]">
        <NavigationBrand />
        <button type="button" ref={toggle} aria-expanded={open} aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-2 text-sm font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d={open ? "m6 6 12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18"} /></svg>
        </button>
        <nav id="primary-navigation" aria-label="Primary" onClick={event => { if ((event.target as Element).closest("a")) setOpen(false); }}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b border-[#ccd6ca] bg-[#fcfcf7] px-[4.5%] py-3 shadow-md lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {navigationLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-11 items-center border-b border-[#dae2d7] text-[.94rem] font-semibold whitespace-nowrap underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-[#9a721d] aria-[current=page]:decoration-2 lg:border-0">
              {label}
            </Link>
          ))}
          <Link href={accountHref} aria-current={pathname === accountHref ? "page" : undefined}
            className="my-2 inline-flex min-h-11 w-fit items-center rounded-[.32rem] bg-[#f8c64a] px-5 font-semibold text-[#182d20] hover:bg-[#ffdb78] motion-safe:transition-colors lg:my-0 lg:ml-2">
            {signedIn ? "My profile" : "Sign in"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
