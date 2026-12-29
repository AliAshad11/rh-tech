"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.png";
import { ChevronIcon } from "./icons";

type NavService = { slug: string; name: string; short: string };
const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dropButton = useRef<HTMLButtonElement>(null);

  // Close both menus after a page change.
  useEffect(() => {
    if (lastPath === pathname) return;
    setLastPath(pathname);
    setMenu(false);
    setDrop(false);
  }, [lastPath, pathname]);

  useEffect(() => {
    if (!menu && !drop) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) menuButton.current?.focus();
      if (drop) dropButton.current?.focus();
      setMenu(false);
      setDrop(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setDrop(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.documentElement.style.overflow = "";
    };
  }, [menu, drop]);

  // Leaving the phone width closes the full-screen menu.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const close = () => mq.matches && setMenu(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) =>
    `rounded-full px-4 py-2.5 text-[1.0625rem] transition-colors duration-200 hover:bg-ice ${active(href) ? "bg-ice font-semibold" : ""}`;

  return (
    <header ref={header} style={{ viewTransitionName: "site-header" }} className="site-header sticky top-0 z-50 border-b border-line/70 bg-white/95 shadow-[0_10px_30px_-26px_rgb(0_24_72/.7)] backdrop-blur-xl">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="RH Tech, home" className="header-logo shrink-0 rounded-md">
          <Image src={logo} alt="" sizes="92px" loading="eager" className="h-[3.6rem] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1.5 rounded-full bg-ice/70 p-1.5 lg:flex">
            <div className="relative" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
            <button ref={dropButton} type="button" aria-haspopup="menu" aria-expanded={drop} aria-controls="services-menu" onFocus={() => setDrop(true)} onClick={() => setDrop((v) => !v)} className={`flex cursor-pointer items-center gap-1.5 ${linkClass("/services")}`}>
              Services <ChevronIcon className={`size-4 transition-transform duration-200 ${drop ? "rotate-180" : ""}`} />
            </button>
            <div id="services-menu" data-open={drop} className="drop-panel absolute top-full right-0 mt-3 max-h-[calc(100dvh-7rem)] w-[min(42rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-card bg-white p-3 shadow-[0_24px_60px_-12px_rgb(0_24_72/.32)] ring-1 ring-line/70 xl:right-auto xl:-left-72">
              <ul className="grid grid-cols-1 gap-0.5 min-[900px]:grid-cols-2" role="menu">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} onClick={() => setDrop(false)} className="block rounded-btn px-3.5 py-2 leading-snug hover:bg-ice">
                      <span className="block font-semibold">{s.name}</span>
                      <span className="mt-0.5 block text-base text-slate">{s.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/services" onClick={() => setDrop(false)} className="btn btn-navy mt-3 w-full">See all services</Link>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={linkClass(l.href)}>{l.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-blue min-h-12! px-6! py-2! shadow-[0_14px_28px_-18px_rgb(0_96_216/.9)] hover:-translate-y-0.5">Get a quote</Link>
        </nav>

        <button ref={menuButton} type="button" aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((v) => !v)} className="header-menu-button btn min-h-12! border-2 border-navy px-5! py-2! lg:hidden">
          {menu ? "Close" : "Menu"}
        </button>
      </div>

      <div id="mobile-menu" data-open={menu} className="menu-panel absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-navy text-white lg:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col gap-8 py-9">
          <ul className="flex flex-col font-head text-3xl font-semibold tracking-tight">
            {[{ href: "/services", label: "Services" }, ...links].map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setMenu(false)} aria-current={active(l.href) ? "page" : undefined} className="block py-2.5">{l.label}</Link></li>
            ))}
          </ul>
          <ul className="grid border-t border-white/25 pt-5 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} onClick={() => setMenu(false)} className="block py-2.5 text-frost">{s.name}</Link></li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setMenu(false)} className="btn btn-swoosh mt-auto">Get a quote</Link>
        </nav>
      </div>
    </header>
  );
}
