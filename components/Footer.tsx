"use client";

import React from "react";

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null);
  const [hoveredSocial, setHoveredSocial] = React.useState<string | null>(null);
  const [btnHovered, setBtnHovered] = React.useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Our Story", href: "/our-story" },
    { label: "Custom Orders", href: "/custom-orders" },
    { label: "Occasions", href: "/occasions" },
    { label: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon /> },
    { label: "Twitter / X", href: "https://x.com", icon: <TwitterIcon /> },
    { label: "WhatsApp", href: "https://wa.me/919999999999", icon: <WhatsAppIcon /> },
  ];

  const linkStyle = (key: string): React.CSSProperties => ({
    color: hoveredLink === key ? "#E63946" : "#e4bebc",
    fontFamily: "Inter, sans-serif",
    fontSize: "0.875rem",
    fontWeight: 400,
    textDecoration: "none",
    transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
    display: "block",
    padding: "0.25rem 0",
    cursor: "pointer",
  });

  return (
    <footer
      style={{
        backgroundColor: "#0a0a0a",
        borderTop: "1px solid rgba(230,57,70,0.15)",
        color: "#ffffff",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Newsletter band */}
      <div
        style={{
          backgroundColor: "#141414",
          borderBottom: "1px solid rgba(228,190,188,0.08)",
          padding: "3rem 2rem",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "1.5rem",
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#E63946",
              margin: 0,
            }}
          >
            Stay in the Loop
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 700,
              color: "#ffffff",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Indulgence, Delivered to Your Inbox
          </h2>
          <p
            style={{
              color: "#e4bebc",
              fontSize: "0.9375rem",
              lineHeight: 1.7,
              maxWidth: "480px",
              margin: 0,
            }}
          >
            New launches, seasonal specials, and exclusive offers — curated for those who appreciate the finer things.
          </p>
          {subscribed ? (
            <p
              style={{
                color: "#6fd8cc",
                fontWeight: 600,
                fontSize: "0.9375rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Thank you for subscribing! Something delicious is on its way.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                justifyContent: "center",
                width: "100%",
                maxWidth: "480px",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                aria-label="Email address for newsletter"
                style={{
                  flex: "1 1 220px",
                  minWidth: "0",
                  backgroundColor: "#0a0a0a",
                  border: "1.5px solid rgba(228,190,188,0.25)",
                  borderRadius: "9999px",
                  padding: "0.75rem 1.25rem",
                  color: "#ffffff",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.875rem",
                  outline: "none",
                  transition: "border-color 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#E63946";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(228,190,188,0.25)";
                }}
              />
              <button
                type="submit"
                onMouseEnter={() => setBtnHovered(true)}
                onMouseLeave={() => setBtnHovered(false)}
                style={{
                  backgroundColor: btnHovered ? "#d02e3a" : "#E63946",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "9999px",
                  padding: "0.75rem 1.75rem",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transform: btnHovered ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main footer body */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "4rem 2rem 2.5rem",
        }}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-12"
          style={{ gap: "3rem" }}
        >
          {/* Brand column */}
          <div className="md:col-span-5" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <p
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "2rem",
                fontWeight: 700,
                color: "#E63946",
                letterSpacing: "-0.03em",
                margin: 0,
                lineHeight: 1,
              }}
            >
              Velours
            </p>
            <p
              style={{
                color: "#e4bebc",
                fontSize: "0.9375rem",
                lineHeight: 1.75,
                margin: 0,
                maxWidth: "340px",
              }}
            >
              Bold. Layered. Unapologetically Indulgent. Artisan cakes crafted with architectural precision and raw, emotional indulgence — made in India, savored intimately.
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  onMouseEnter={() => setHoveredSocial(label)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    borderRadius: "9999px",
                    border: "1.5px solid",
                    borderColor: hoveredSocial === label ? "#E63946" : "rgba(228,190,188,0.2)",
                    color: hoveredSocial === label ? "#E63946" : "#e4bebc",
                    backgroundColor: hoveredSocial === label ? "rgba(230,57,70,0.08)" : "transparent",
                    transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                    textDecoration: "none",
                    flexShrink: 0,
                  }}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#E63946",
                margin: 0,
              }}
            >
              Quick Links
            </p>
            <nav aria-label="Footer quick links">
              {quickLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onMouseEnter={() => setHoveredLink(label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={linkStyle(label)}
                  className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] rounded"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact / Info column */}
          <div className="md:col-span-4" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#E63946",
                margin: 0,
              }}
            >
              Get in Touch
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <p style={{ color: "#e4bebc", fontSize: "0.875rem", margin: 0, lineHeight: 1.6 }}>
                For custom orders and bulk inquiries, reach out to us directly.
              </p>
              <a
                href="mailto:hello@velours.in"
                style={{
                  color: hoveredLink === "email" ? "#E63946" : "#e4bebc",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  fontWeight: 500,
                  transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                onMouseEnter={() => setHoveredLink("email")}
                onMouseLeave={() => setHoveredLink(null)}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] rounded"
                aria-label="Email us at hello@velours.in"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                hello@velours.in
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: hoveredLink === "whatsapp" ? "#E63946" : "#e4bebc",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  fontWeight: 500,
                  transition: "color 0.25s cubic-bezier(0.4,0,0.2,1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
                onMouseEnter={() => setHoveredLink("whatsapp")}
                onMouseLeave={() => setHoveredLink(null)}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] rounded"
                aria-label="Contact us on WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                +91 99999 99999
              </a>
              <p
                style={{
                  color: "#e4bebc",
                  fontSize: "0.875rem",
                  margin: "0.5rem 0 0",
                  lineHeight: 1.6,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.5rem",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }} aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Mumbai, Maharashtra, India
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            backgroundColor: "rgba(228,190,188,0.08)",
            margin: "3rem 0 1.75rem",
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <p
            style={{
              color: "#e4bebc",
              fontSize: "0.8125rem",
              margin: 0,
              opacity: 0.7,
            }}
          >
            &copy; {CURRENT_YEAR} Velours. All rights reserved. Made with love in India.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
              <a
                key={item}
                href="#"
                onMouseEnter={() => setHoveredLink(item)}
                onMouseLeave={() => setHoveredLink(null)}
                style={{
                  color: hoveredLink === item ? "#E63946" : "#e4bebc",
                  fontSize: "0.8125rem",
                  textDecoration: "none",
                  opacity: hoveredLink === item ? 1 : 0.6,
                  transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E63946] rounded"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}