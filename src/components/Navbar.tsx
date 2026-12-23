"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, UserRound } from "lucide-react";
import { Logo } from "./ui";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export default function Navbar({ nav }: { nav: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith("/" + href.split("/")[1]));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
      <div className="mx-auto flex h-[76px] max-w-[1520px] items-center justify-between gap-4 px-5">
        <Logo />

        <nav className="hidden items-center min-[1024px]:flex min-[1360px]:gap-1" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-1.5 py-2 text-[14px] min-[1360px]:px-2.5 min-[1360px]:text-[15px] font-medium whitespace-nowrap transition hover:text-ink ${active(item.href) ? "text-ink" : "text-muted"}`}
                >
                  {item.label}
                  <ChevronDown className="size-3.5 transition group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute top-full left-0 w-64 translate-y-2 pt-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-[10px] border border-line bg-white p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-[6px] px-3 py-2.5 text-[15px] font-medium hover:bg-cream">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-1.5 py-2 text-[14px] min-[1360px]:px-2.5 min-[1360px]:text-[15px] font-medium whitespace-nowrap transition hover:text-ink ${active(item.href) ? "text-ink" : "text-muted"}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" aria-label="Student login or dashboard" title="Student login or dashboard" className="hidden size-11 shrink-0 place-items-center rounded-full bg-[#f4f4f4] transition hover:bg-line sm:grid">
            <UserRound className="size-5" />
          </Link>
          {/* These two buttons hide at the widths where they don't fit beside the full menu */}
          <Link href="/career" className="hidden rounded-[4px] bg-yellow px-4 py-3 text-[14px] font-medium whitespace-nowrap transition hover:-translate-y-0.5 md:max-[1024px]:block min-[1520px]:block">
            Explore Your Career
          </Link>
          <Link href="/admissions" className="hidden rounded-[4px] bg-ink px-4 py-3 text-[14px] font-medium whitespace-nowrap text-white transition hover:-translate-y-0.5 sm:max-[1024px]:block min-[1180px]:block">
            Apply for Admission
          </Link>
          <button onClick={() => setOpen(!open)} className="grid size-11 place-items-center min-[1024px]:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)} className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-white px-5 pb-6 min-[1024px]:hidden">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-line py-3">
              <Link href={item.href} className="text-[18px] font-medium">
                {item.label}
              </Link>
              {item.children && (
                <div className="mt-2 flex flex-col gap-2 pl-4">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} className="text-muted">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-5 grid gap-3">
            <Link href="/admissions" className="rounded-[4px] bg-ink py-3.5 text-center font-medium text-white">
              Apply for Admission
            </Link>
            <Link href="/career" className="rounded-[4px] bg-yellow py-3.5 text-center font-medium">
              Explore Your Career
            </Link>
            <Link href="/login" className="rounded-[4px] border border-line py-3.5 text-center font-medium">
              Student Login / Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
