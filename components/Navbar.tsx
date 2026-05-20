"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgeAnimate, setBadgeAnimate] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgeAnimate(true);
      const t = setTimeout(() => setBadgeAnimate(false), 400);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const navLinkStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#e4bebc",
    fontFamily: "Inter, sans-serif",
    padding: "0",
    transition: "color 0.3s cubic-bezier(0.4,0,0.2,1)",
  };

  const iconBtnStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#E63946",
    padding: "0.25rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "0.375rem",
    transition: "opacity 0.2s cubic-bezier(0.4,0,0.2,1), transform 0.15s cubic-bezier(0.4,0,0.2,1)",
    position: "relative" as const,
  };

  function NavLink({ label, path }: { label: string; path: string }) {
    const [hovered, setHovered] = useState(false);
    return (
      <button
        onClick={() => {
          router.push(path);
          setMobileOpen(false);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          ...navLinkStyle,
          color: hovered ? "#E63946" : "#e4bebc",
        }}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] rounded"
      >
        {label}
      </button>
    );
  }

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "rgba(20,20,20,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(230,57,70,0.12)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.35)" : "none",
        transition: "box-shadow 0.4s cubic-bezier(0.4,0,0.2,1), border-color 0.4s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 2rem",
          height: "5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left nav links — desktop */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
          className="hidden md:flex"
        >
          <NavLink label="Shop" path="/shop" />
          <NavLink label="Our Story" path="/our-story" />
          <NavLink label="Custom Orders" path="/custom-orders" />
          <NavLink label="Occasions" path="/occasions" />
        </nav>

        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "#E63946",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            padding: "0.25rem 0",
            transition: "opacity 0.2s cubic-bezier(0.4,0,0.2,1)",
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] rounded"
          aria-label="Velours — Go to homepage"
        >
          Velours
        </button>

        {/* Right icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {/* Cart icon */}
          <button
            onClick={() => router.push("/cart")}
            aria-label={`Shopping cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            style={iconBtnStyle}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {totalItems > 0 && (
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  backgroundColor: "#E63946",
                  color: "#ffffff",
                  borderRadius: "9999px",
                  minWidth: "18px",
                  height: "18px",
                  fontSize: "0.625rem",
                  fontWeight: 700,
                  fontFamily: "Inter, sans-serif",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 4px",
                  transform: badgeAnimate ? "scale(1.3)" : "scale(1)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
                  border: "2px solid #141414",
                  lineHeight: 1,
                }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          {/* Account icon */}
          <button
            onClick={() => router.push("/account")}
            aria-label="My account"
            style={iconBtnStyle}
            className="hidden md:flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            style={{
              ...iconBtnStyle,
              color: "#e4bebc",
            }}
            className="md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            {mobileOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        aria-hidden={!mobileOpen}
        style={{
          overflow: "hidden",
          maxHeight: mobileOpen ? "400px" : "0px",
          transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
          backgroundColor: "rgba(14,14,14,0.97)",
          borderTop: mobileOpen ? "1px solid rgba(230,57,70,0.15)" : "1px solid transparent",
        }}
      >
        <nav
          aria-label="Mobile navigation"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0",
            padding: "1rem 2rem 1.5rem",
          }}
        >
          {[
            { label: "Shop", path: "/shop" },
            { label: "Our Story", path: "/our-story" },
            { label: "Custom Orders", path: "/custom-orders" },
            { label: "Occasions", path: "/occasions" },
            { label: "My Account", path: "/account" },
          ].map(({ label, path }) => (
            <MobileNavLink
              key={path}
              label={label}
              path={path}
              onClose={() => setMobileOpen(false)}
              router={router}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}

function MobileNavLink({
  label,
  path,
  onClose,
  router,
}: {
  label: string;
  path: string;
  onClose: () => void;
  router: ReturnType<typeof useRouter>;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={() => {
        router.push(path);
        onClose();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: "Inter, sans-serif",
        fontSize: "0.875rem",
        fontWeight: 600,
        letterSpacing: "0.1em",
        textTransform: "uppercase" as const,
        color: hovered ? "#E63946" : "#e4bebc",
        padding: "1rem 0",
        textAlign: "left" as const,
        borderBottom: "1px solid rgba(228,190,188,0.08)",
        width: "100%",
        transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
      }}
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0e0e0e] rounded"
    >
      {label}
    </button>
  );
}