"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect } from "react";

export default function VeloursPage() {
  const router = useRouter();
  const { addItem } = useCart();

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

  const products = [
    {
      id: "salted-caramel-mirage",
      name: "Salted Caramel Mirage",
      price: 2400,
      tags: ["Rich", "Nutty"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkvRIq87CgusCnecqcUCKEwYhKAPOHwVt3WQ8_pv5eJuZedOt59SdxGtWa5-4wSCOGR45bHPn16zuOKT4Z676b0X1uHbep1G822Arlc9sUlLM1u5svQKt0Fc7NT_Z3AmqK1OiMz8snoreJYOeVTCbXDCHXX5zjVOLPJF1zK0LWO6ofrLvYqX6RSi3ziS2fuUmmQujOaygeoBY7O5yeG-i3Y1fJC5Qs17YcP6cTuYzSKkDgAmt5RmOJ-SSfilD4qY5wVlenZGsbJR8",
      mt: false,
    },
    {
      id: "wild-blueberry-chevre",
      name: "Wild Blueberry Chèvre",
      price: 2800,
      tags: ["Tart", "Velvety"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBm6eD-buq7Q_Z2rszkpAWZZFVYLDAfI_ZFwvQgA_0jiIuor53D5BN3AjZApIR4EvLFAEmwN6BVnnBrkBvus-jdzdlvmYm6XIzWky6U2Wm25uLuBUJXeh6_rLaZZfctFfvmipD0EXhJpr9UTm3ZBnKEqmG-swv2v2DQwnDcl2Hlmn9hlZeVeucnReE4ANEoSExNUnN9xV5ObokiqmYW0OR9ZtvNag_dc7uu3tVYu8rQ08FlXKq6XtPyw6l9fxcIP_2kRGyFsk7O1Z4",
      mt: true,
    },
    {
      id: "nocturne-70-cocoa",
      name: "Nocturne 70% Cocoa",
      price: 2600,
      tags: ["Intense", "Classic"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD36sGAitQhQ1Up0oiXugAiQfwJxjgiCJuRGMSOv7q80yYNxmGHm9aivmSpHntDRlcbUm6RTj4JpNbivp9cR8PC_IGzOi5QSra3tr2jWCB5jBcBlVEt8uvPxXl6X3i6Kvu-XqHiPyGZ6QPPLkxN4fbm89IviWBN0QoiOK6_R8pJ5FifhRnEylawQZPf1_bnyHED56LX0PQ9qaHkGkIn9UgNrBl-HbRkJfLqm5DqkZxbGD_jyE7MtLu_YTZh4daV8TFzvcATROtr0rU",
      mt: false,
    },
  ];

  const occasions = [
    {
      label: "Weddings",
      sub: "Explore Tiered Masterpieces",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkspyRe6JEDU61-aD0vVHSwm0Wy8EYNPU3wS2-_N-G4UVh55unBrQ4GQrPgWy5Ws8f57SuvrNNdqs3H2DJ6aJyr3HWmJ50ANN1X58m_2p-5n1M9NaRapamqLwD8eoS7csYGnNSEJqITkawbUV5u9ZLqJiqwDntaeQcSsPUFahSIJwJ-AwY7yfM8U1Ge8s87MN18F2dpRWfQ6k4G06Wy7xx7J6Qw0RQksJqu_DRxy5YjHbp_azRCmwf-W6QAD81Vk-W8_xmDTM4V2M",
    },
    {
      label: "Celebrations",
      sub: "Mark the Milestone",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkF1EZJf0otMbnFjHgM0qz6Nf85z3vD-eRAHaC9_rZHfrfmrWtKwJK1peFMBlMdixzXlY-M2vH32Huz0eKh0G9Pme_LsLq2ni8g48fBJ9LQryVdHQjxjfMJ7-pRUvVht__QE5-th61bIwSO6QW3fMcsYATjBurikN5fe6K-4liYEcymEsQGLbKmCJDtItvsEGFCj7P0scRnt-XbqTqDTK1hZGNV3jub-HagMq45gjvd_052tDCZnOMPUU7v17f80gOZ9fxK4cNLgo",
    },
    {
      label: "Corporate Gifting",
      sub: "Leave a Lasting Impression",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi-iX63M2BY5k3mvxQwT5mNrSwIi_LDC5cHnGVZnQ3x4ECqUguy2NPQlDjkldgM7phgX3AVIZips6GhAIc75lpEP-TN7HsGw1O1ylZf8o-TkjjCk7v2KWXCzUQbilf6dfXsCi8dB-KXsks73fRbkPazhGdgXcAu5YBui7tWdi7GPwykSz6Fv6DaV-nd992aau24nKUcuGM6SQhYhxE9la7aZJVv7hVpoWMadu1FxUZ9W9YDliCGgFJiKnD4VplI4i_idoKknWvwQI",
    },
  ];

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div
      className="page-enter"
      style={{ background: "#0a0a0a", color: "#ffffff", minHeight: "100vh" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        .editorial-hover { transition: all 0.5s ease; }
        .editorial-hover:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(230,57,70,0.15); }
        .ghost-btn-hover:hover { color: #FFD60A; text-decoration: underline; text-underline-offset: 4px; }
        .pill-primary { background-color: #E63946; color: #ffffff; }
        .pill-accent { background-color: #FFD60A; color: #000000; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .is-hidden { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .visible { opacity: 1 !important; transform: translateY(0) !important; }
        .btn-lift { transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), box-shadow 0.25s cubic-bezier(0.4,0,0.2,1); }
        .btn-lift:hover { transform: scale(1.04); box-shadow: 0 8px 24px rgba(230,57,70,0.25); }
        .btn-lift:active { transform: scale(0.97); }
        .card-hover { transition: transform 0.5s ease, box-shadow 0.5s ease; }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(230,57,70,0.15); }
        .nav-link { color: #aaaaaa; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; font-family: 'Inter', sans-serif; font-weight: 600; transition: color 0.3s; }
        .nav-link:hover { color: #E63946; }
        .page-enter { animation: pageFadeIn 0.6s ease forwards; }
        @keyframes pageFadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* TopNavBar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
          background: "rgba(10,10,10,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 40px",
            height: "80px",
          }}
        >
          {/* Left nav links */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <button
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
              onClick={() => router.push("/shop")}
            >
              Shop
            </button>
            <button
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
              onClick={() => router.push("/shop")}
            >
              Our Story
            </button>
            <button
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
              onClick={() => router.push("/shop")}
            >
              Custom Orders
            </button>
            <button
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
              onClick={() => router.push("/shop")}
            >
              Occasions
            </button>
          </div>

          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Playfair Display', serif",
              fontSize: "28px",
              color: "#E63946",
              letterSpacing: "-0.02em",
              fontWeight: 700,
            }}
          >
            Velours
          </button>

          {/* Right icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#E63946" }}>
            <button
              aria-label="shopping_bag"
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#E63946",
                transition: "opacity 0.3s",
                fontSize: "24px",
              }}
            >
              🛍
            </button>
            <button
              aria-label="person"
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#E63946",
                transition: "opacity 0.3s",
                fontSize: "24px",
              }}
            >
              👤
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          width: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          paddingBottom: "80px",
        }}
      >
        {/* Hero background image */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img
            alt="Hero Cake Image"
            src="/product-1.jpg"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              opacity: 0.8,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0.4) 50%, transparent 100%)",
            }}
          />
        </div>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "32px",
          }}
        >
          <div style={{ maxWidth: "672px" }}>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(56px, 8vw, 96px)",
                color: "#ffffff",
                marginBottom: "16px",
                letterSpacing: "-0.02em",
                lineHeight: 1,
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              Velours
            </h1>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "18px",
                color: "#e0e0e0",
                marginBottom: "32px",
                maxWidth: "512px",
                lineHeight: 1.7,
              }}
            >
              Bold. Layered. Unapologetically Indulgent.
            </p>
            <button
              className="pill-accent btn-lift"
              onClick={() => router.push("/shop")}
              style={{
                height: "56px",
                padding: "0 32px",
                borderRadius: "9999px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s, transform 0.25s, box-shadow 0.25s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#FFE55C";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#FFD60A";
              }}
            >
              Shop Indulgence
            </button>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#aaaaaa",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: "32px", height: "1px", background: "#aaaaaa", display: "inline-block" }} />
            Made in India
          </div>
        </div>
      </section>

      {/* Craft Story */}
      <section
        className="reveal"
        style={{
          padding: "120px 40px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "48px",
            alignItems: "center",
          }}
        >
          {/* Image col */}
          <div
            style={{
              gridColumn: "span 7",
              position: "relative",
              height: "600px",
              overflow: "hidden",
              borderRadius: "8px",
            }}
          >
            <img
              alt="Cake detail shot"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiAoD-os_N6lV_r-UE07CgAAQeG5btXTHwcW2Nv0A9yXUXQxD61ldssTLzBPe-lP1lBShWRe9tdGRMVSTb286AKvpXKR4UvW2e5VRMuSlTzsVGWG4Q49MORsCbNfY0qUu3DkvVX8GjsBSJvKWq9px0WORw9FLO0XV4CUncbBNQdAtp-dnvyN7NG2Fl4CExto-7Ji471BwfXxr2LBXpwSxfRKyEw1LXflwURuU0ejH5S4EAlWjnLhCOibwR1Pr6nJBDqhO1s5d1PCo"
              className="editorial-hover"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Text col */}
          <div
            style={{
              gridColumn: "span 5",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                color: "#E63946",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: "12px",
              }}
            >
              The Craft
            </h2>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 4vw, 52px)",
                color: "#ffffff",
                lineHeight: 1.1,
                marginBottom: "32px",
                letterSpacing: "-0.01em",
              }}
            >
              Artistry in Every Layer.
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#aaaaaa",
                lineHeight: 1.7,
                marginBottom: "20px",
              }}
            >
              We believe pastry is an art form, a delicate balance of deep flavors and structural integrity. Every creation is conceived with architectural precision and finished with raw, emotional indulgence.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#aaaaaa",
                lineHeight: 1.7,
                marginBottom: "32px",
              }}
            >
              Sourced globally. Crafted locally. Savored intimately.
            </p>
            <div>
              <button
                className="ghost-btn-hover"
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid #ffffff",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#ffffff",
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  paddingBottom: "4px",
                  transition: "color 0.3s",
                }}
              >
                Discover Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section
        className="reveal"
        style={{
          padding: "120px 40px",
          background: "#0a0a0a",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              color: "#E63946",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              marginBottom: "12px",
            }}
          >
            Signature Collection
          </h2>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            Unapologetic Indulgence
          </h3>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "32px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="card-hover"
              onClick={() =>
                router.push(
                  "/product?name=" +
                    encodeURIComponent(product.name) +
                    "&price=" +
                    product.price +
                    "&img=" +
                    encodeURIComponent(product.img)
                )
              }
              style={{
                cursor: "pointer",
                marginTop: product.mt ? "48px" : "0",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "500px",
                  overflow: "hidden",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  background: "#141414",
                }}
                onMouseEnter={(e) => {
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                  if (img) img.style.transform = "scale(1.05)";
                  const overlay = e.currentTarget.querySelector(".hover-overlay") as HTMLElement;
                  if (overlay) overlay.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                  if (img) img.style.transform = "scale(1)";
                  const overlay = e.currentTarget.querySelector(".hover-overlay") as HTMLElement;
                  if (overlay) overlay.style.opacity = "0";
                }}
              >
                <img
                  alt={product.name}
                  src={product.img}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  }}
                />
                <div
                  className="hover-overlay"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0,0,0,0.2)",
                    opacity: 0,
                    transition: "opacity 0.5s ease",
                  }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h4
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      color: "#ffffff",
                      marginBottom: "8px",
                      fontWeight: 600,
                    }}
                  >
                    {product.name}
                  </h4>
                  <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: "4px 12px",
                          background: "rgba(247,127,136,0.15)",
                          color: "#F77F88",
                          borderRadius: "9999px",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "10px",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "18px",
                      color: "#aaaaaa",
                      fontWeight: 500,
                    }}
                  >
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "64px" }}>
          <button
            className="pill-primary btn-lift"
            onClick={() => router.push("/shop")}
            style={{
              height: "56px",
              padding: "0 40px",
              borderRadius: "9999px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s, transform 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#d02e3a";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#E63946";
            }}
          >
            View Full Collection
          </button>
        </div>
      </section>

      {/* Occasions Strip */}
      <section className="reveal" style={{ padding: "120px 0", overflow: "hidden" }}>
        <div
          style={{
            padding: "0 40px",
            maxWidth: "1400px",
            margin: "0 auto",
            marginBottom: "32px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              color: "#E63946",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              marginBottom: "12px",
            }}
          >
            Curated Moments
          </h2>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            For Every Occasion
          </h3>
        </div>

        <div
          className="hide-scrollbar"
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            padding: "0 40px 32px 40px",
            scrollSnapType: "x mandatory",
          }}
        >
          {occasions.map((occ) => (
            <div
              key={occ.label}
              onClick={() => router.push("/shop")}
              style={{
                minWidth: "600px",
                height: "400px",
                position: "relative",
                borderRadius: "8px",
                overflow: "hidden",
                scrollSnapAlign: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1)";
              }}
            >
              <img
                alt={occ.label}
                src={occ.img}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, #0a0a0a 0%, transparent 60%)",
                  opacity: 0.8,
                }}
              />
              <div style={{ position: "absolute", bottom: "32px", left: "32px" }}>
                <h4
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "24px",
                    color: "#ffffff",
                    marginBottom: "8px",
                    fontWeight: 600,
                  }}
                >
                  {occ.label}
                </h4>
                <span
                  className="ghost-btn-hover"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#aaaaaa",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    cursor: "pointer",
                    transition: "color 0.3s",
                  }}
                >
                  {occ.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom CTA Banner */}
      <section
        className="reveal"
        style={{
          padding: "120px 40px",
          background: "#0a0a0a",
          borderTop: "1px solid #141414",
        }}
      >
        <div
          style={{
            maxWidth: "896px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "40px", marginBottom: "24px" }}>🎂</div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              color: "#ffffff",
              marginBottom: "32px",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Craft Your Dream Cake
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "#aaaaaa",
              marginBottom: "48px",
              maxWidth: "672px",
              margin: "0 auto 48px auto",
              lineHeight: 1.7,
            }}
          >
            Collaborate with our master pastry chefs to design a bespoke creation tailored entirely to your palette and aesthetic vision.
          </p>
          <button
            className="pill-accent btn-lift"
            onClick={() => router.push("/shop")}
            style={{
              height: "56px",
              padding: "0 40px",
              borderRadius: "9999px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s, transform 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#FFE55C";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#FFD60A";
            }}
          >
            Enquire Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0d0d0d", width: "100%", padding: "80px 0 0 0" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "32px",
            padding: "0 40px",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                color: "#E63946",
                display: "inline-block",
                marginBottom: "24px",
                fontWeight: 700,
              }}
            >
              Velours
            </button>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                color: "#aaaaaa",
                maxWidth: "280px",
                lineHeight: 1.6,
              }}
            >
              High-end artisanal pastry studio crafting uncompromising indulgence.
            </p>
          </div>

          {/* Explore */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h5
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: "8px",
              }}
            >
              Explore
            </h5>
            {["Shop", "Our Story", "Occasions"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#aaaaaa",
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#FFD60A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#aaaaaa";
                }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Legal */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h5
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: "8px",
              }}
            >
              Legal
            </h5>
            {["Privacy Policy", "Shipping Info", "Ingredients"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#aaaaaa",
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#FFD60A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#aaaaaa";
                }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Connect */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h5
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                marginBottom: "8px",
              }}
            >
              Connect
            </h5>
            {["Contact Us", "Instagram"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#aaaaaa",
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#FFD60A";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#aaaaaa";
                }}
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Footer bottom */}
        <div
          style={{
            padding: "32px 40px",
            maxWidth: "1400px",
            margin: "48px auto 0 auto",
            borderTop: "1px solid #141414",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "#666666",
            }}
          >
            © 2024 Velours Artisan Patisserie. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}