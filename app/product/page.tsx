"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";

const images = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBARBUjMB4zdatWEoQ-FgqnMdEC8zACRp8Ovqxei_01vvPSK5C487qSZaHllyNGegTmSUO810nhXVxyQHcnEgtpxd4vHrf5u2qBQ5DZCBDOIa1n_6tU36PIlkmmLFX23TJxvQzlXL0kB2HEMHs3MhvZU2MxrWQtJDVfFYNa4_T4oGepLsjR37Y5dlJyNN_LD_wUXxy4igPXC3k7HQbkSnKHLIH0CQ2BcMe0PZX0VqY2F5aA_aSGSTzO2P4xESw14kgKrZiZn8HAyQM",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDiAoD-os_N6lV_r-UE07CgAAQeG5btXTHwcW2Nv0A9yXUXQxD61ldssTLzBPe-lP1lBShWRe9tdGRMVSTb286AKvpXKR4UvW2e5VRMuSlTzsVGWG4Q49MORsCbNfY0qUu3DkvVX8GjsBSJvKWq9px0WORw9FLO0XV4CUncbBNQdAtp-dnvyN7NG2Fl4CExto-7Ji471BwfXxr2LBXpwSxfRKyEw1LXflwURuU0ejH5S4EAlWjnLhCOibwR1Pr6nJBDqhO1s5d1PCo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAkvRIq87CgusCnecqcUCKEwYhKAPOHwVt3WQ8_pv5eJuZedOt59SdxGtWa5-4wSCOGR45bHPn16zuOKT4Z676b0X1uHbep1G822Arlc9sUlLM1u5svQKt0Fc7NT_Z3AmqK1OiMz8snoreJYOeVTCbXDCHXX5zjVOLPJF1zK0LWO6ofrLvYqX6RSi3ziS2fuUmmQujOaygeoBY7O5yeG-i3Y1fJC5Qs17YcP6cTuYzSKkDgAmt5RmOJ-SSfilD4qY5wVlenZGsbJR8",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBm6eD-buq7Q_Z2rszkpAWZZFVYLDAfI_ZFwvQgA_0jiIuor53D5BN3AjZApIR4EvLFAEmwN6BVnnBrkBvus-jdzdlvmYm6XIzWky6U2Wm25uLuBUJXeh6_rLaZZfctFfvmipD0EXhJpr9UTm3ZBnKEqmG-swv2v2DQwnDcl2Hlmn9hlZeVeucnReE4ANEoSExNUnN9xV5ObokiqmYW0OR9ZtvNag_dc7uu3tVYu8rQ08FlXKq6XtPyw6l9fxcIP_2kRGyFsk7O1Z4",
];

const colors = [
  { label: "Classic Red", value: "classic-red", hex: "#E63946" },
  { label: "Blush Pink", value: "blush-pink", hex: "#ffb3b6" },
  { label: "Midnight Cocoa", value: "midnight-cocoa", hex: "#3b1f1f" },
  { label: "Ivory Cream", value: "ivory-cream", hex: "#f5f0e8" },
];

const reviews = [
  {
    name: "Priya Mehta",
    location: "Mumbai",
    rating: 5,
    text: "Absolutely stunning. The red velvet was moist, deeply flavoured, and the rosettes looked like they came from a Parisian patisserie. Ordered for my anniversary — made the entire evening.",
    date: "December 2024",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD36sGAitQhQ1Up0oiXugAiQfwJxjgiCJuRGMSOv7q80yYNxmGHm9aivmSpHntDRlcbUm6RTj4JpNbivp9cR8PC_IGzOi5QSra3tr2jWCB5jBcBlVEt8uvPxXl6X3i6Kvu-XqHiPyGZ6QPPLkxN4fbm89IviWBN0QoiOK6_R8pJ5FifhRnEylawQZPf1_bnyHED56LX0PQ9qaHkGkIn9UgNrBl-HbRkJfLqm5DqkZxbGD_jyE7MtLu_YTZh4daV8TFzvcATROtr0rU",
  },
  {
    name: "Arjun Kapoor",
    location: "Delhi",
    rating: 5,
    text: "Velours is in a different league. The layering is architectural — you can taste the precision in every bite. I've gifted this twice and both times the reaction was pure disbelief.",
    date: "November 2024",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkspyRe6JEDU61-aD0vVHSwm0Wy8EYNPU3wS2-_N-G4UVh55unBrQ4GQrPgWy5Ws8f57SuvrNNdqs3H2DJ6aJyr3HWmJ50ANN1X58m_2p-5n1M9NaRapamqLwD8eoS7csYGnNSEJqITkawbUV5u9ZLqJiqwDntaeQcSsPUFahSIJwJ-AwY7yfM8U1Ge8s87MN18F2dpRWfQ6k4G06Wy7xx7J6Qw0RQksJqu_DRxy5YjHbp_azRCmwf-W6QAD81Vk-W8_xmDTM4V2M",
  },
  {
    name: "Sneha Iyer",
    location: "Bangalore",
    rating: 5,
    text: "I ordered the full cake for a corporate event and it was the centrepiece of the evening. Guests kept asking where it was from. The cream frosting — light, not overly sweet — was perfection.",
    date: "October 2024",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi-iX63M2BY5k3mvxQwT5mNrSwIi_LDC5cHnGVZnQ3x4ECqUguy2NPQlDjkldgM7phgX3AVIZips6GhAIc75lpEP-TN7HsGw1O1ylZf8o-TkjjCk7v2KWXCzUQbilf6dfXsCi8dB-KXsks73fRbkPazhGdgXcAu5YBui7tWdi7GPwykSz6Fv6DaV-nd992aau24nKUcuGM6SQhYhxE9la7aZJVv7hVpoWMadu1FxUZ9W9YDliCGgFJiKnD4VplI4i_idoKknWvwQI",
  },
];

const relatedProducts = [
  {
    name: "Salted Caramel Mirage",
    price: 2400,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD36sGAitQhQ1Up0oiXugAiQfwJxjgiCJuRGMSOv7q80yYNxmGHm9aivmSpHntDRlcbUm6RTj4JpNbivp9cR8PC_IGzOi5QSra3tr2jWCB5jBcBlVEt8uvPxXl6X3i6Kvu-XqHiPyGZ6QPPLkxN4fbm89IviWBN0QoiOK6_R8pJ5FifhRnEylawQZPf1_bnyHED56LX0PQ9qaHkGkIn9UgNrBl-HbRkJfLqm5DqkZxbGD_jyE7MtLu_YTZh4daV8TFzvcATROtr0rU",
  },
  {
    name: "Wild Blueberry Chèvre",
    price: 2800,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkspyRe6JEDU61-aD0vVHSwm0Wy8EYNPU3wS2-_N-G4UVh55unBrQ4GQrPgWy5Ws8f57SuvrNNdqs3H2DJ6aJyr3HWmJ50ANN1X58m_2p-5n1M9NaRapamqLwD8eoS7csYGnNSEJqITkawbUV5u9ZLqJiqwDntaeQcSsPUFahSIJwJ-AwY7yfM8U1Ge8s87MN18F2dpRWfQ6k4G06Wy7xx7J6Qw0RQksJqu_DRxy5YjHbp_azRCmwf-W6QAD81Vk-W8_xmDTM4V2M",
  },
  {
    name: "Nocturne 70% Cocoa",
    price: 2600,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBi-iX63M2BY5k3mvxQwT5mNrSwIi_LDC5cHnGVZnQ3x4ECqUguy2NPQlDjkldgM7phgX3AVIZips6GhAIc75lpEP-TN7HsGw1O1ylZf8o-TkjjCk7v2KWXCzUQbilf6dfXsCi8dB-KXsks73fRbkPazhGdgXcAu5YBui7tWdi7GPwykSz6Fv6DaV-nd992aau24nKUcuGM6SQhYhxE9la7aZJVv7hVpoWMadu1FxUZ9W9YDliCGgFJiKnD4VplI4i_idoKknWvwQI",
  },
];

export default function ProductPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const paramName = searchParams.get("name") || "Unapologetic Indulgence";
  const paramPrice = Number(searchParams.get("price")) || 3200;
  const paramImg = searchParams.get("img") || images[0];

  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  const displayImages = [paramImg, ...images.slice(1)];

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  const selectedColorObj = colors.find((c) => c.value === selectedColor) || colors[0];

  const handleAddToCart = () => {
    addItem({
      id: `velours-red-velvet-${selectedColor}`,
      name: paramName,
      price: paramPrice,
      quantity,
      color: selectedColorObj.label,
      image: displayImages[activeImg],
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addItem({
      id: `velours-red-velvet-${selectedColor}`,
      name: paramName,
      price: paramPrice,
      quantity,
      color: selectedColorObj.label,
      image: displayImages[activeImg],
    });

    if (!razorpayLoaded || typeof (window as any).Razorpay === "undefined") {
      router.push("/checkout");
      return;
    }

    const options = {
      key: "rzp_test_",
      amount: paramPrice * quantity * 100,
      currency: "INR",
      name: "Velours",
      description: paramName,
      image: displayImages[0],
      handler: function () {
        router.push("/checkout");
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: "#E63946",
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#ffffff", fontFamily: "Inter, sans-serif", minWidth: 0 }}>
      {/* NAVBAR */}
      <header style={{ backgroundColor: "#0a0a0a", borderBottom: "1px solid #1f1f1f", position: "sticky", top: 0, zIndex: 40 }}>
        <nav className="flex items-center justify-between px-5 md:px-10 py-4">
          <button
            onClick={() => router.push("/")}
            style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.02em", background: "none", border: "none", cursor: "pointer" }}
          >
            Velours
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Shop", action: () => router.push("/shop") },
              { label: "Our Story", action: () => router.push("/") },
              { label: "Occasions", action: () => router.push("/shop") },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{ background: "none", border: "none", color: "#e4bebc", fontSize: "0.875rem", letterSpacing: "0.05em", cursor: "pointer", transition: "color 0.3s cubic-bezier(0.4,0,0.2,1)" }}
                onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "#ffffff")}
                onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "#e4bebc")}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/checkout")}
              className="hidden md:flex items-center gap-2"
              style={{ background: "none", border: "1px solid #333", color: "#e4bebc", padding: "8px 18px", borderRadius: "2px", fontSize: "0.8rem", letterSpacing: "0.08em", cursor: "pointer", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#E63946"; (e.currentTarget as HTMLButtonElement).style.color = "#ffffff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#333"; (e.currentTarget as HTMLButtonElement).style.color = "#e4bebc"; }}
            >
              Cart
            </button>
            <button
              className="md:hidden flex flex-col gap-1 p-2"
              style={{ background: "none", border: "none", cursor: "pointer", minWidth: 44, minHeight: 44, display: "flex", alignItems: "center", justifyContent: "center" }}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <span style={{ display: "block", width: 22, height: 2, backgroundColor: "#ffffff", transition: "all 0.3s" }} />
              <span style={{ display: "block", width: 22, height: 2, backgroundColor: "#ffffff", transition: "all 0.3s" }} />
              <span style={{ display: "block", width: 14, height: 2, backgroundColor: "#ffffff", transition: "all 0.3s" }} />
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div
          style={{ position: "fixed", inset: 0, backgroundColor: "#0a0a0a", zIndex: 100, display: "flex", flexDirection: "column", padding: "1.5rem" }}
        >
          <div className="flex justify-between items-center mb-12">
            <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem", fontWeight: 700 }}>Velours</span>
            <button
              onClick={() => setMenuOpen(false)}
              style={{ background: "none", border: "none", color: "#ffffff", fontSize: "1.5rem", cursor: "pointer", minWidth: 44, minHeight: 44 }}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-col gap-6">
            {[
              { label: "Shop", action: () => { router.push("/shop"); setMenuOpen(false); } },
              { label: "Our Story", action: () => { router.push("/"); setMenuOpen(false); } },
              { label: "Occasions", action: () => { router.push("/shop"); setMenuOpen(false); } },
              { label: "Cart", action: () => { router.push("/checkout"); setMenuOpen(false); } },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{ background: "none", border: "none", color: "#ffffff", fontSize: "2rem", fontFamily: "Playfair Display, serif", fontWeight: 600, textAlign: "left", cursor: "pointer", padding: "4px 0" }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div style={{ marginTop: "auto", color: "#e4bebc", fontSize: "0.8rem", letterSpacing: "0.1em" }}>
            HIGH-END ARTISANAL PASTRY STUDIO
          </div>
        </div>
      )}

      <main>
        {/* BREADCRUMB */}
        <section style={{ borderBottom: "1px solid #1a1a1a" }}>
          <div className="px-5 md:px-10 py-3 flex items-center gap-2" style={{ fontSize: "0.75rem", color: "#666", letterSpacing: "0.05em" }}>
            <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", padding: 0 }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "#E63946")}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "#666")}
            >Home</button>
            <span style={{ color: "#333" }}>/</span>
            <button onClick={() => router.push("/shop")} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", padding: 0 }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "#E63946")}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "#666")}
            >Shop</button>
            <span style={{ color: "#333" }}>/</span>
            <span style={{ color: "#e4bebc" }}>{paramName}</span>
          </div>
        </section>

        {/* PRODUCT HERO */}
        <section className="px-5 md:px-10 py-10 md:py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 max-w-6xl mx-auto">

            {/* IMAGE GALLERY */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              {/* Main image */}
              <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", overflow: "hidden", backgroundColor: "#141414", borderRadius: "4px" }}>
                <img
                  src={displayImages[activeImg]}
                  alt={`${paramName} - Velours multi-layered red velvet cake with white cream frosting and piped rosettes on white ceramic cake stand`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)" }}
                />
                {/* Badge */}
                <div style={{ position: "absolute", top: 16, left: 16, backgroundColor: "#E63946", color: "#fff", fontSize: "0.65rem", letterSpacing: "0.14em", padding: "4px 10px", fontWeight: 700 }}>
                  SIGNATURE
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {displayImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      border: activeImg === i ? "2px solid #E63946" : "2px solid transparent",
                      borderRadius: "3px",
                      overflow: "hidden",
                      aspectRatio: "1 / 1",
                      cursor: "pointer",
                      padding: 0,
                      background: "none",
                      transition: "border-color 0.3s cubic-bezier(0.4,0,0.2,1)",
                      minWidth: 44,
                      minHeight: 44,
                    }}
                    aria-label={`View image ${i + 1} of ${paramName}`}
                  >
                    <img
                      src={img}
                      alt={`${paramName} thumbnail ${i + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: activeImg === i ? 1 : 0.5, transition: "opacity 0.3s" }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* PRODUCT INFO */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              {/* Trust signals */}
              <div className="flex flex-wrap items-center gap-3">
                <div style={{ backgroundColor: "#141414", border: "1px solid #2a2a2a", borderRadius: "2px", padding: "4px 12px", fontSize: "0.7rem", color: "#e4bebc", letterSpacing: "0.1em" }}>
                  🇮🇳 MADE IN INDIA
                </div>
                <div style={{ backgroundColor: "#141414", border: "1px solid #2a2a2a", borderRadius: "2px", padding: "4px 12px", fontSize: "0.7rem", color: "#6fd8cc", letterSpacing: "0.1em" }}>
                  FREE DELIVERY
                </div>
                <div style={{ backgroundColor: "#141414", border: "1px solid #2a2a2a", borderRadius: "2px", padding: "4px 12px", fontSize: "0.7rem", color: "#e4bebc", letterSpacing: "0.1em" }}>
                  ★ 4.9 (312 reviews)
                </div>
              </div>

              {/* Title */}
              <div>
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.18em", color: "#E63946", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase" }}>Signature Collection</p>
                <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "12px" }}>
                  {paramName}
                </h1>
                <p style={{ color: "#e4bebc", fontSize: "1rem", lineHeight: 1.7 }}>
                  Bold. Layered. Unapologetically Indulgent. Seven alternating strata of deep red velvet and whipped cream cheese frosting, finished with cascading rosettes and hand-scattered red crumbs.
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span style={{ fontFamily: "Playfair Display, serif", fontSize: "2.25rem", fontWeight: 700, color: "#ffffff" }}>
                  ₹{paramPrice.toLocaleString("en-IN")}
                </span>
                <span style={{ fontSize: "0.85rem", color: "#555", textDecoration: "line-through" }}>
                  ₹{(paramPrice + 600).toLocaleString("en-IN")}
                </span>
                <span style={{ backgroundColor: "rgba(230,57,70,0.15)", color: "#E63946", fontSize: "0.75rem", fontWeight: 700, padding: "3px 8px", borderRadius: "2px" }}>
                  SAVE ₹600
                </span>
              </div>

              {/* Divider */}
              <div style={{ height: 1, backgroundColor: "#1f1f1f" }} />

              {/* Color swatches */}
              <div>
                <p style={{ fontSize: "0.78rem", letterSpacing: "0.12em", color: "#e4bebc", fontWeight: 600, marginBottom: "12px", textTransform: "uppercase" }}>
                  Frosting: <span style={{ color: "#ffffff", fontWeight: 400, letterSpacing: 0 }}>{selectedColorObj.label}</span>
                </p>
                <div className="flex gap-3 flex-wrap">
                  {colors.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setSelectedColor(c.value)}
                      aria-label={`Select ${c.label} frosting`}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        backgroundColor: c.hex,
                        border: selectedColor === c.value ? "2px solid #E63946" : "2px solid #333",
                        outline: selectedColor === c.value ? "2px solid rgba(230,57,70,0.4)" : "none",
                        outlineOffset: 2,
                        cursor: "pointer",
                        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                        minWidth: 44,
                        minHeight: 44,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: c.hex, display: "block" }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <p style={{ fontSize: "0.78rem", letterSpacing: "0.12em", color: "#e4bebc", fontWeight: 600, marginBottom: "12px", textTransform: "uppercase" }}>Quantity</p>
                <div className="flex items-center gap-0" style={{ border: "1px solid #2a2a2a", display: "inline-flex", borderRadius: "2px" }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ width: 44, height: 44, background: "none", border: "none", color: "#e4bebc", fontSize: "1.2rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1f1f1f")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent")}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span style={{ width: 48, height: 44, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", fontWeight: 600, borderLeft: "1px solid #2a2a2a", borderRight: "1px solid #2a2a2a" }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ width: 44, height: 44, background: "none", border: "none", color: "#e4bebc", fontSize: "1.2rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.2s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1f1f1f")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent")}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTA Buttons — desktop */}
              <div className="hidden md:flex flex-col gap-3">
                <button
                  onClick={handleAddToCart}
                  style={{
                    backgroundColor: addedToCart ? "#6fd8cc" : "transparent",
                    border: `2px solid ${addedToCart ? "#6fd8cc" : "#E63946"}`,
                    color: addedToCart ? "#0a0a0a" : "#E63946",
                    padding: "16px 32px",
                    fontSize: "0.85rem",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    borderRadius: "2px",
                  }}
                  onMouseEnter={(e) => {
                    if (!addedToCart) {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#E63946";
                      (e.currentTarget as HTMLButtonElement).style.color = "#ffffff";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!addedToCart) {
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                      (e.currentTarget as HTMLButtonElement).style.color = "#E63946";
                    }
                  }}
                >
                  {addedToCart ? "✓ ADDED TO CART" : "ADD TO CART"}
                </button>
                <button
                  onClick={handleBuyNow}
                  style={{
                    backgroundColor: "#E63946",
                    border: "2px solid #E63946",
                    color: "#ffffff",
                    padding: "16px 32px",
                    fontSize: "0.85rem",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    borderRadius: "2px",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#c62b36"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#c62b36"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#E63946"; (e.currentTarget as HTMLButtonElement).style.borderColor = "#E63946"; }}
                >
                  BUY NOW — PAY VIA RAZORPAY
                </button>
              </div>

              {/* Product features */}
              <div style={{ backgroundColor: "#141414", border: "1px solid #1f1f1f", borderRadius: "4px", padding: "20px" }}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "◈", label: "7 Layers", sub: "Architectural precision" },
                    { icon: "◈", label: "48hr Fresh", sub: "Baked to order" },
                    { icon: "◈", label: "No Preservatives", sub: "All-natural ingredients" },
                    { icon: "◈", label: "Serves 10–12", sub: "Ideal for celebrations" },
                  ].map((f) => (
                    <div key={f.label} className="flex items-start gap-2">
                      <span style={{ color: "#E63946", fontSize: "0.9rem", marginTop: 2 }}>{f.icon}</span>
                      <div>
                        <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#ffffff", letterSpacing: "0.05em" }}>{f.label}</div>
                        <div style={{ fontSize: "0.7rem", color: "#666" }}>{f.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE CRAFT */}
        <section style={{ borderTop: "1px solid #1a1a1a", borderBottom: "1px solid #1a1a1a", backgroundColor: "#0d0d0d" }}>
          <div className="px-5 md:px-10 py-16 md:py-24 max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
              <div className="w-full lg:w-1/2">
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.18em", color: "#E63946", fontWeight: 600, marginBottom: "16px", textTransform: "uppercase" }}>The Craft</p>
                <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "24px" }}>
                  Artistry in Every Layer.
                </h2>
                <p style={{ color: "#e4bebc", fontSize: "1rem", lineHeight: 1.8, marginBottom: "20px" }}>
                  We believe pastry is an art form, a delicate balance of deep flavors and structural integrity. Every creation is conceived with architectural precision and finished with raw, emotional indulgence.
                </p>
                <p style={{ color: "#666", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "32px" }}>
                  Sourced globally. Crafted locally. Savored intimately. Our red velvet uses Valrhona cocoa, free-range eggs, and buttermilk sourced from small dairy farms across Maharashtra.
                </p>
                <button
                  onClick={() => router.push("/shop")}
                  style={{ background: "none", border: "none", color: "#E63946", fontSize: "0.85rem", letterSpacing: "0.12em", fontWeight: 700, cursor: "pointer", padding: 0, textDecoration: "underline", textUnderlineOffset: "5px" }}
                >
                  DISCOVER OUR STORY →
                </button>
              </div>
              <div className="w-full lg:w-1/2">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[images[4] || images[0], images[5] || images[1], images[6] || images[2], images[7] || images[3]].map((img, i) => (
                    <div key={i} style={{ aspectRatio: "1 / 1", overflow: "hidden", borderRadius: "3px", backgroundColor: "#141414" }}>
                      <img
                        src={img}
                        alt={`Velours cake craftsmanship detail ${i + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)" }}
                        onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1)")}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section style={{ borderBottom: "1px solid #1a1a1a" }}>
          <div className="px-5 md:px-10 py-16 md:py-24 max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p style={{ fontSize: "0.7rem", letterSpacing: "0.18em", color: "#E63946", fontWeight: 600, marginBottom: "12px", textTransform: "uppercase" }}>Curated Moments</p>
              <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "8px" }}>
                Savored by Many
              </h2>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>4.9 stars · 312 verified buyers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid #1f1f1f",
                    borderRadius: "4px",
                    padding: "28px",
                    transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 10px 30px rgba(230,57,70,0.15)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "#2a2a2a";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "#1f1f1f";
                  }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <span key={j} style={{ color: "#E63946", fontSize: "0.9rem" }}>★</span>
                    ))}
                  </div>
                  <p style={{ color: "#e4bebc", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "20px", fontStyle: "italic" }}>
                    "{r.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={r.img}
                      alt={`${r.name} - Velours customer`}
                      style={{ width: 40, height: 40, borderRadius: "50%", objectFit: "cover", border: "2px solid #2a2a2a" }}
                    />
                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffffff" }}>{r.name}</div>
                      <div style={{ fontSize: "0.72rem", color: "#555" }}>{r.location} · {r.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RELATED PRODUCTS */}
        <section style={{ borderBottom: "1px solid #1a1a1a" }}>
          <div className="px-5 md:px-10 py-16 md:py-24 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
              <div>
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.18em", color: "#E63946", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase" }}>Signature Collection</p>
                <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
                  You Might Also Savour
                </h2>
              </div>
              <button
                onClick={() => router.push("/shop")}
                style={{ background: "none", border: "1px solid #333", color: "#e4bebc", padding: "10px 22px", fontSize: "0.78rem", letterSpacing: "0.12em", cursor: "pointer", borderRadius: "2px", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#E63946"; (e.currentTarget as HTMLButtonElement).style.color = "#ffffff"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#333"; (e.currentTarget as HTMLButtonElement).style.color = "#e4bebc"; }}
              >
                VIEW FULL COLLECTION
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => router.push("/product?name=" + encodeURIComponent(p.name) + "&price=" + p.price + "&img=" + encodeURIComponent(p.img))}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
                >
                  <div
                    style={{
                      backgroundColor: "#141414",
                      border: "1px solid #1f1f1f",
                      borderRadius: "4px",
                      overflow: "hidden",
                      transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 10px 30px rgba(230,57,70,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                    }}
                  >
                    <div style={{ aspectRatio: "4 / 3", overflow: "hidden" }}>
                      <img
                        src={p.img}
                        alt={`${p.name} - Velours artisanal cake`}
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)" }}
                        onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = "scale(1)")}
                      />
                    </div>
                    <div style={{ padding: "20px" }}>
                      <p style={{ fontSize: "0.68rem", letterSpacing: "0.14em", color: "#E63946", fontWeight: 600, marginBottom: "6px", textTransform: "uppercase" }}>Artisan Cake</p>
                      <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "1.15rem", fontWeight: 600, color: "#ffffff", marginBottom: "10px", lineHeight: 1.3 }}>{p.name}</h3>
                      <div className="flex items-center justify-between">
                        <span style={{ fontFamily: "Playfair Display, serif", fontSize: "1.2rem", fontWeight: 700, color: "#ffffff" }}>₹{p.price.toLocaleString("en-IN")}</span>
                        <span style={{ fontSize: "0.72rem", color: "#666", letterSpacing: "0.08em" }}>View Details →</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BESPOKE / OCCASIONS */}
        <section style={{ backgroundColor: "#0d0d0d" }}>
          <div className="px-5 md:px-10 py-16 md:py-24 max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-1/2 order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "Weddings", img: images[2] },
                    { title: "Celebrations", img: images[3] },
                  ].map((item) => (
                    <div key={item.title} style={{ position: "relative", aspectRatio: "3 / 4", overflow: "hidden", borderRadius: "3px" }}>
                      <img
                        src={item.img}
                        alt={`Velours cake for ${item.title}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)" }} />
                      <div style={{ position: "absolute", bottom: 16, left: 16 }}>
                        <p style={{ fontFamily: "Playfair Display, serif", fontSize: "1.1rem", fontWeight: 600, color: "#ffffff" }}>{item.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.18em", color: "#E63946", fontWeight: 600, marginBottom: "16px", textTransform: "uppercase" }}>For Every Occasion</p>
                <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "20px" }}>
                  Bespoke Creations for Your Most Intimate Moments
                </h2>
                <p style={{ color: "#e4bebc", fontSize: "1rem", lineHeight: 1.8, marginBottom: "32px" }}>
                  Collaborate with our master pastry chefs to design a bespoke creation tailored entirely to your palette and aesthetic vision.
                </p>
                <button
                  onClick={() => router.push("/shop")}
                  style={{
                    backgroundColor: "#E63946",
                    border: "2px solid #E63946",
                    color: "#ffffff",
                    padding: "16px 32px",
                    fontSize: "0.85rem",
                    letterSpacing: "0.14em",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    borderRadius: "2px",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#c62b36"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#E63946"; }}
                >
                  ENQUIRE NOW
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "#060606", borderTop: "1px solid #1a1a1a", padding: "40px 20px 24px" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            <div>
              <p style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>Velours</p>
              <p style={{ color: "#444", fontSize: "0.8rem", maxWidth: 260, lineHeight: 1.7 }}>High-end artisanal pastry studio crafting uncompromising indulgence.</p>
            </div>
            <div className="flex gap-12">
              <div>
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.14em", color: "#E63946", fontWeight: 700, marginBottom: "12px" }}>SHOP</p>
                {["All Cakes", "Weddings", "Celebrations", "Custom Orders"].map((l) => (
                  <button key={l} onClick={() => router.push("/shop")} style={{ display: "block", background: "none", border: "none", color: "#555", fontSize: "0.82rem", cursor: "pointer", padding: "3px 0", transition: "color 0.2s" }}
                    onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "#e4bebc")}
                    onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "#555")}
                  >{l}</button>
                ))}
              </div>
              <div>
                <p style={{ fontSize: "0.7rem", letterSpacing: "0.14em", color: "#E63946", fontWeight: 700, marginBottom: "12px" }}>INFO</p>
                {["Our Story", "Ingredients", "Delivery", "Contact"].map((l) => (
                  <button key={l} onClick={() => router.push("/")} style={{ display: "block", background: "none", border: "none", color: "#555", fontSize: "0.82rem", cursor: "pointer", padding: "3px 0", transition: "color 0.2s" }}
                    onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "#e4bebc")}
                    onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "#555")}
                  >{l}</button>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 20, display: "flex", flexDirection: "column", gap: 4 }}>
            <p style={{ color: "#333", fontSize: "0.75rem", textAlign: "center" }}>© 2024 Velours. All rights reserved. Made with care in India.</p>
            <p style={{ color: "#222", fontSize: "0.7rem", textAlign: "center" }}>Payments secured by Razorpay · Free delivery on orders above ₹1,500</p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div
        className="md:hidden"
        style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50, backgroundColor: "#0a0a0a", borderTop: "1px solid #1f1f1f", padding: "12px 16px", display: "flex", gap: 10, alignItems: "center" }}
      >
        <div style={{ flexShrink: 0 }}>
          <p style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.08em" }}>TOTAL</p>
          <p style={{ fontFamily: "Playfair Display, serif", fontSize: "1.1rem", fontWeight: 700, color: "#ffffff" }}>₹{(paramPrice * quantity).toLocaleString("en-IN")}</p>
        </div>
        <button
          onClick={handleAddToCart}
          style={{
            flex: 1,
            backgroundColor: addedToCart ? "#6fd8cc" : "transparent",
            border: `2px solid ${addedToCart ? "#6fd8cc" : "#E63946"}`,
            color: addedToCart ? "#0a0a0a" : "#E63946",
            padding: "13px 8px",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
            fontWeight: 700,
            cursor: "pointer",
            borderRadius: "2px",
            transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          {addedToCart ? "✓ ADDED" : "ADD TO CART"}
        </button>
        <button
          onClick={handleBuyNow}
          style={{
            flex: 1,
            backgroundColor: "#E63946",
            border: "2px solid #E63946",
            color: "#ffffff",
            padding: "13px 8px",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
            fontWeight: 700,
            cursor: "pointer",
            borderRadius: "2px",
            transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#c62b36"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#E63946"; }}
        >
          BUY NOW
        </button>
      </div>

      {/* bottom padding for mobile sticky bar */}
      <div className="md:hidden" style={{ height: 80 }} />
    </div>
  );
}