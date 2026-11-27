"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import { NAV_ITEMS } from "./site-data";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Tokyo Isesaki home"
    >
      <span className="logo-mark">
        <span>日</span>
      </span>
      <span className="logo-copy">
        <strong>Tokyo Isesaki</strong>
        <small>International Education Foundation</small>
      </span>
    </Link>
  );
}

function HeaderBar({ pathname }: { pathname: string }) {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname && openForPath !== null;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Let keyboard users close the menu with Escape and return focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="topbar" role="region" aria-label="Contact and registration details">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="topbar-item topbar-address">
              <MapPin size={13} /> Near Baby Land, Ward 9, New Road, Pokhara
            </span>
            <span className="topbar-divider topbar-hours" aria-hidden="true" />
            <span className="topbar-item topbar-hours">
              <Clock3 size={13} /> Sun–Fri, 6:00 AM – 6:00 PM
            </span>
          </div>
          <span className="topbar-badge">
            <BadgeCheck size={13} /> MOEST 2082/83 · Reg. No. 899
          </span>
          <div className="topbar-right">
            <span className="topbar-item">
              <Phone size={13} />
              <a href="tel:+97761577526">+977 61-577526</a>
              <span className="topbar-phone-alt">
                {" "}/ <a href="tel:+9779846574759">+977 984-6574759</a>
              </span>
            </span>
            <a
              href="mailto:tokyoisesaki88@gmail.com"
              className="topbar-item topbar-email"
            >
              <Mail size={13} /> tokyoisesaki88@gmail.com
            </a>
            <a
              href="https://www.facebook.com/p/Tokyo-isesaki-International-education-foundation-100041318187193/"
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-social"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={isActive(href) ? "active" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link href="/login" className="portal-link">
              <UserRound size={18} />
              <span>Portal</span>
            </Link>
            <Link href="/counselling" className="btn btn-primary btn-small">
              Free Counselling <ArrowRight size={16} />
            </Link>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            onClick={() => setOpenForPath(open ? null : pathname)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={isActive(href) ? "active" : undefined}
                onClick={() => setOpenForPath(null)}
              >
                {label}
                <ChevronRight size={16} />
              </Link>
            ))}
            {/*
              Portal + counselling links are only needed in the menu on phones.
              From 761px up, .header-actions already shows them in the header bar,
              so CSS hides these copies (.mobile-nav-extra) to avoid duplicates.
            */}
            <Link
              href="/login"
              className="mobile-nav-extra"
              onClick={() => setOpenForPath(null)}
            >
              Student Portal <UserRound size={16} />
            </Link>
            <Link
              href="/counselling"
              className="btn btn-primary mobile-nav-extra"
              onClick={() => setOpenForPath(null)}
            >
              Get Free Counselling
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

function HeaderWithPathname() {
  const pathname = usePathname();
  return <HeaderBar pathname={pathname} />;
}

export function Header() {
  return (
    <Suspense fallback={<HeaderBar pathname="" />}>
      <HeaderWithPathname />
    </Suspense>
  );
}