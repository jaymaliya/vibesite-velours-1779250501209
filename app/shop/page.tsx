"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef, Suspense } from "react";

const products = [
  { id: 1, img: "/product-1.jpg", name: "multi-layered red velvet", description: "A multi-layered red velvet cake with white cream frosting, red crumbs, and piped", price: 0, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "tall, round caramel", description: "A tall, round caramel cake with glossy caramel drizzles, piped cream frosting, caramel", price: 300, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "round white cheesecake", description: "A round white cheesecake with a light brown crust, topped with dark purple blueberries,", price: 400, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "round, dark chocolate", description: "A round, dark chocolate cake with ridged frosting, a piped border, and chocolate", price: 500, badge: "" }
];

const filterLabels = ["Red Velvet", "Caramel", "Cheesecake", "Chocolate", "Seasonal"];

function ShopPageInner() {
  const router = useRouter();
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState("Red Velvet");
  const [addedIds, setAddedIds] = useState<{ [key: number]: boolean }>({});
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => el.classList.add("is-hidden"));
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("is-hidden");
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = (e: React.MouseEvent, p: typeof products[0]) => {
    e.stopPropagation();
    addItem({
      id: crypto.randomUUID(),
      name: p.name,
      price: p.price,
      quantity: 1,
      image: p.img,
    });
    setAddedIds((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [p.id]: false }));
    }, 1500);
  };

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
      }}
    >
      {/* Global styles injected via style tag workaround using a hidden element with dangerouslySetInnerHTML is not allowed; use Tailwind/inline only */}
      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 32px",
            height: "80px",
          }}
        >
          {/* Brand */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "serif",
              fontSize: "28px",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.04em",
              padding: 0,
            }}
          >
            Velours
          </button>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              gap: "32px",
            }}
          >
            {[
              { label: "Shop", path: "/shop" },
              { label: "Our Story", path: "/" },
              { label: "Custom Orders", path: "/" },
              { label: "Occasions", path: "/" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => router.push(link.path)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: link.label === "Shop" ? 700 : 400,
                  color: link.label === "Shop" ? "#ffffff" : "rgba(255,255,255,0.6)",
                  borderBottom: link.label === "Shop" ? "2px solid #E63946" : "none",
                  paddingBottom: link.label === "Shop" ? "4px" : "0",
                  transition: "color 0.3s",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    link.label === "Shop" ? "#ffffff" : "rgba(255,255,255,0.6)";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <button
              aria-label="shopping_bag"
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ffffff",
                fontSize: "22px",
                display: "flex",
                alignItems: "center",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.7")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button>
            <button
              aria-label="person"
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#ffffff",
                fontSize: "22px",
                display: "flex",
                alignItems: "center",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.7")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Trust Strip */}
      <div
        style={{
          marginTop: "80px",
          background: "#141414",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          textAlign: "center",
          padding: "10px 16px",
          fontSize: "12px",
          color: "rgba(255,255,255,0.55)",
          letterSpacing: "0.04em",
        }}
      >
        ★★★★★ 4.8 &nbsp;|&nbsp; 10,000+ customers &nbsp;|&nbsp; Free Shipping &nbsp;|&nbsp; Made in India
      </div>

      {/* Main */}
      <main
        style={{
          flexGrow: 1,
          paddingTop: "48px",
          paddingBottom: "80px",
          paddingLeft: "clamp(16px, 4vw, 48px)",
          paddingRight: "clamp(16px, 4vw, 48px)",
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <header
          className="reveal"
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontFamily: "serif",
              fontSize: "clamp(36px, 6vw, 72px)",
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: "12px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Our Indulgent Collection
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.55)",
              fontWeight: 400,
              letterSpacing: "0.01em",
            }}
          >
            Bold Flavors, Layered Perfection.
          </p>
        </header>

        {/* Filters */}
        <section
          aria-label="Product Filters"
          className="reveal"
          style={{
            marginBottom: "40px",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {filterLabels.map((label) => {
            const isActive = activeFilter === label;
            return (
              <button
                key={label}
                onClick={() => setActiveFilter(label)}
                style={{
                  background: isActive ? "#E63946" : "transparent",
                  color: "#ffffff",
                  border: isActive ? "none" : "1px solid #ffffff",
                  height: "56px",
                  padding: "0 28px",
                  borderRadius: "9999px",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)";
                  } else {
                    (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  } else {
                    (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                  }
                }}
              >
                {label}
              </button>
            );
          })}
        </section>

        {/* Product Grid */}
        <section
          aria-label="Products List"
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "24px",
          }}
        >
          {products.map((p) => {
            const isHovered = hoveredCard === p.id;
            return (
              <article
                key={p.id}
                className="card-hover"
                onClick={() =>
                  router.push(
                    `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                  )
                }
                onMouseEnter={() => setHoveredCard(p.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#141414",
                  borderRadius: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
                  transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? "0 10px 30px rgba(230, 57, 70, 0.15)"
                    : "0 2px 8px rgba(0,0,0,0.3)",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4/5",
                    overflow: "hidden",
                    background: "#0a0a0a",
                    borderRadius: "12px 12px 0 0",
                  }}
                >
                  <img
                    alt={p.name}
                    src={p.img}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 700ms ease",
                      transform: isHovered ? "scale(1.06)" : "scale(1)",
                      display: "block",
                    }}
                  />
                  {/* Badge */}
                  {p.badge && (
                    <div
                      style={{
                        position: "absolute",
                        top: "14px",
                        left: "14px",
                        background: "#E63946",
                        color: "#ffffff",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        borderRadius: "9999px",
                      }}
                    >
                      {p.badge}
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div
                  style={{
                    padding: "20px 24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    flexGrow: 1,
                  }}
                >
                  <div style={{ flex: 1, marginRight: "16px" }}>
                    <h2
                      style={{
                        fontSize: "18px",
                        fontWeight: 600,
                        color: isHovered ? "#E63946" : "#ffffff",
                        marginBottom: "8px",
                        textTransform: "capitalize",
                        transition: "color 0.2s",
                        lineHeight: 1.3,
                        fontFamily: "serif",
                      }}
                    >
                      {p.name}
                    </h2>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "rgba(255,255,255,0.45)",
                        lineHeight: 1.5,
                        marginBottom: "12px",
                      }}
                    >
                      {p.description}
                    </p>
                    {/* Signature / Classic badge for product 1 and 4 */}
                    {p.id === 1 && (
                      <span
                        style={{
                          display: "inline-block",
                          background: "rgba(247,127,136,0.15)",
                          color: "#ffb3b1",
                          padding: "4px 12px",
                          borderRadius: "9999px",
                          fontSize: "10px",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        Signature
                      </span>
                    )}
                    {p.id === 4 && (
                      <span
                        style={{
                          display: "inline-block",
                          background: "rgba(247,127,136,0.15)",
                          color: "#ffb3b1",
                          padding: "4px 12px",
                          borderRadius: "9999px",
                          fontSize: "10px",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        Classic
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "10px",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "22px",
                        fontWeight: 600,
                        color: "#ffffff",
                        fontFamily: "serif",
                      }}
                    >
                      {p.price === 0 ? "₹—" : `₹${p.price}`}
                    </div>
                    <button
                      onClick={(e) => handleAddToCart(e, p)}
                      style={{
                        background: addedIds[p.id] ? "#22c55e" : "#E63946",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "9999px",
                        padding: "10px 18px",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        transition: "all 0.2s ease",
                        transform: "scale(1)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.04)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "0 4px 14px rgba(230,57,70,0.35)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                      }}
                      onMouseDown={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.97)";
                      }}
                      onMouseUp={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.04)";
                      }}
                    >
                      {addedIds[p.id] ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: "#0d0d0d",
          width: "100%",
          padding: "64px 0",
          marginTop: "auto",
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "32px",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 32px",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "serif",
                fontSize: "22px",
                fontWeight: 700,
                color: "#ffffff",
                marginBottom: "12px",
                letterSpacing: "-0.02em",
              }}
            >
              Velours
            </div>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.6,
              }}
            >
              © 2024 Velours Artisan Patisserie. All rights reserved.
            </p>
          </div>

          {/* Links */}
          {[
            { label: "Privacy Policy", path: "/" },
            { label: "Shipping Info", path: "/" },
            { label: "Contact Us", path: "/" },
            { label: "Ingredients", path: "/" },
          ].map((link) => (
            <div key={link.label} style={{ display: "flex", alignItems: "flex-start" }}>
              <button
                onClick={() => router.push(link.path)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: 0,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "#ffffff")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)")
                }
              >
                {link.label}
              </button>
            </div>
          ))}
        </div>
      </footer>

      <style>{`
        .is-hidden { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .visible { opacity: 1 !important; transform: translateY(0) !important; }
        .reveal { transition: opacity 0.6s ease, transform 0.6s ease; }
      `}</style>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ background: "#0a0a0a", minHeight: "100vh" }} />}>
      <ShopPageInner />
    </Suspense>
  );
}