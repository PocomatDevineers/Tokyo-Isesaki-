"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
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
      aria-label="Tokyo Ishashaki home"
    >
      <span className="logo-mark">
        <span>日</span>
      </span>
      <span className="logo-copy">
        <strong>Tokyo Ishashaki</strong>
        <small>Japanese Education &amp; Consultancy</small>
      </span>
    </Link>
  );
}

function HeaderBar({ pathname }: { pathname: string }) {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname && openForPath !== null;

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={14} /> Mahendrapool, Pokhara, Nepal
          </span>
          <span className="topbar-message">
            Your trusted pathway from Nepal to Japan
          </span>
          <div>
            <a href="tel:+977014000000">
              <Phone size={14} /> +977 01 400 0000
            </a>
            <a href="mailto:hello@tokyoishashaki.com">
              <Mail size={14} /> hello@tokyoishashaki.com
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
            className="menu-button"
            onClick={() => setOpenForPath(open ? null : pathname)}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav">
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
            <Link href="/login" onClick={() => setOpenForPath(null)}>
              Student Portal <UserRound size={16} />
            </Link>
            <Link
              href="/counselling"
              className="btn btn-primary"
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
