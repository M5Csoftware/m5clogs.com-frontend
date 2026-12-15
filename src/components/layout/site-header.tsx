"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { featureLinks, serviceLinks } from "@/lib/site-config";

type DropdownItem = { href: Route; label: string; description?: string };

function Dropdown({
  label,
  items,
  isOpen,
  onToggle,
}: {
  label: string;
  items: readonly DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="nav-dropdown">
      <button
        type="button"
        className="nav-dropdown-trigger"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {label}
      </button>
      {isOpen && (
        <div
          className={
            label === "Features"
              ? "dropdown-panel feature-dropdown-panel"
              : "dropdown-panel service-dropdown-panel"
          }
        >
          {items.map((item) => (
            <Link href={item.href} key={item.href} onClick={onToggle}>
              {item.label}
              {item.description && <span>{item.description}</span>}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const toggle = (name: string) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <nav ref={navRef} aria-label="Main navigation" className="site-nav">
          <Link aria-label="M5C Logistics home" className="brand" href="/">
            <Image
              alt="M5C Logistics"
              className="brand-logo"
              height={35}
              priority
              src="/m5c-logo.png"
              width={196}
            />
          </Link>

          {/* Mobile menu */}
          <details className="nav-menu">
            <summary>Menu</summary>
            <div className="nav-panel">
              <Dropdown
                label="Services"
                items={serviceLinks}
                isOpen={openDropdown === "services-mobile"}
                onToggle={() => toggle("services-mobile")}
              />
              <Dropdown
                label="Features"
                items={featureLinks}
                isOpen={openDropdown === "features-mobile"}
                onToggle={() => toggle("features-mobile")}
              />
              <Link href="/ecommerce-export-shipping">Pricing</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <div className="nav-actions">
                <Link className="text-link" href="/track">
                  Track
                </Link>
                <Link className="button button-primary" href="/get-a-quote">
                  Get a quote
                </Link>
              </div>
            </div>
          </details>

          {/* Desktop nav */}
          <div className="desktop-nav">
            <Dropdown
              label="Services"
              items={serviceLinks}
              isOpen={openDropdown === "services"}
              onToggle={() => toggle("services")}
            />
            <Dropdown
              label="Features"
              items={featureLinks}
              isOpen={openDropdown === "features"}
              onToggle={() => toggle("features")}
            />
            <Link href="/ecommerce-export-shipping">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="desktop-actions">
            <Link className="text-link" href="/track">
              Track
            </Link>
            <Link className="button button-primary" href="/get-a-quote">
              Get a quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
