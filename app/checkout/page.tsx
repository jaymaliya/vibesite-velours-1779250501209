"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();

  const [form, setForm] = useState({
    email: "",
    phone: "",
    fullName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  const shippingCost = totalPrice > 500 ? 0 : 150;
  const orderTotal = totalPrice + shippingCost;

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    if (id === "phone" || id === "postalCode") {
      if (!/^\d*$/.test(value)) return;
    }
    setForm((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (form.phone.length !== 10)
      newErrors.phone = "Phone must be 10 digits";
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.address.trim()) newErrors.address = "Street address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    else if (form.postalCode.length !== 6)
      newErrors.postalCode = "Postal code must be 6 digits";
    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (items.length === 0) {
      router.push("/shop");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: orderTotal }),
      });
      const order = await res.json();
      const rzp = new (window as any).Razorpay({
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Velours",
        description: "Order Payment",
        handler: () => {
          clearCart();
          router.push("/");
        },
      });
      rzp.open();
    } catch {
      clearCart();
      router.push("/");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = (fieldId: string): React.CSSProperties => ({
    backgroundColor: "transparent",
    border: "none",
    borderBottom: `1px solid ${errors[fieldId] ? "#E63946" : "#404040"}`,
    borderRadius: 0,
    color: "#ffffff",
    transition: "border-color 0.3s ease",
    width: "100%",
    padding: "12px 0",
    outline: "none",
    fontSize: "14px",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const getInputStyle = (fieldId: string): React.CSSProperties => ({
    ...inputStyle(fieldId),
    borderBottomColor:
      focusedField === fieldId
        ? "#E63946"
        : errors[fieldId]
        ? "#E63946"
        : "#404040",
  });

  if (items.length === 0) {
    return (
      <div
        style={{ background: "#0a0a0a", minHeight: "100vh", color: "#ffffff" }}
        className="page-enter"
      >
        <header
          style={{
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            padding: "20px 0",
          }}
          className="w-full flex justify-center items-center"
        >
          <a
            onClick={() => router.push("/")}
            style={{
              fontFamily: "serif",
              fontSize: "24px",
              color: "#E63946",
              letterSpacing: "-0.05em",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Velours
          </a>
        </header>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "70vh",
            gap: "24px",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "18px" }}>
            Your cart is empty.
          </p>
          <button
            onClick={() => router.push("/shop")}
            style={{
              backgroundColor: "#E63946",
              color: "#ffffff",
              height: "56px",
              borderRadius: "9999px",
              border: "none",
              padding: "0 40px",
              fontSize: "13px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "translateY(-2px)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 10px 30px rgba(230,57,70,0.15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform =
                "translateY(0)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ background: "#0a0a0a", minHeight: "100vh", color: "#ffffff" }}
      className="page-enter"
    >
      <header
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "20px 0",
        }}
        className="w-full flex justify-center items-center"
      >
        <a
          onClick={() => router.push("/")}
          style={{
            fontFamily: "serif",
            fontSize: "24px",
            color: "#E63946",
            letterSpacing: "-0.05em",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          Velours
        </a>
      </header>

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span
            style={{
              color: "#E63946",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "12px",
              fontWeight: 600,
            }}
          >
            Secure Checkout
          </span>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontFamily: "serif",
              fontWeight: 700,
              color: "#ffffff",
              margin: 0,
            }}
          >
            Complete Your Order
          </h1>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "40px",
            alignItems: "start",
          }}
        >
          {/* Left Column: Shipping Form */}
          <div
            className="reveal"
            style={{ gridColumn: "span 1" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              {/* Contact Information */}
              <section>
                <h2
                  style={{
                    fontSize: "20px",
                    fontFamily: "serif",
                    color: "#ffffff",
                    marginBottom: "24px",
                    fontWeight: 600,
                  }}
                >
                  Contact Information
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div>
                    <input
                      id="email"
                      type="email"
                      placeholder="Email address"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("email")}
                    />
                    {errors.email && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone number"
                      value={form.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      maxLength={10}
                      style={getInputStyle("phone")}
                    />
                    {errors.phone && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <h2
                  style={{
                    fontSize: "20px",
                    fontFamily: "serif",
                    color: "#ffffff",
                    marginBottom: "24px",
                    fontWeight: 600,
                  }}
                >
                  Shipping Address
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "24px",
                  }}
                >
                  <div style={{ gridColumn: "1 / -1" }}>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Full name"
                      value={form.fullName}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("fullName")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("fullName")}
                    />
                    {errors.fullName && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <input
                      id="address"
                      type="text"
                      placeholder="Street address"
                      value={form.address}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("address")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("address")}
                    />
                    {errors.address && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.address}
                      </p>
                    )}
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <input
                      id="apartment"
                      type="text"
                      placeholder="Apartment, suite, etc. (optional)"
                      value={form.apartment}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("apartment")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("apartment")}
                    />
                  </div>
                  <div>
                    <input
                      id="city"
                      type="text"
                      placeholder="City"
                      value={form.city}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("city")}
                      onBlur={() => setFocusedField(null)}
                      style={getInputStyle("city")}
                    />
                    {errors.city && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <input
                      id="postalCode"
                      type="text"
                      placeholder="Postal code"
                      value={form.postalCode}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("postalCode")}
                      onBlur={() => setFocusedField(null)}
                      maxLength={6}
                      style={getInputStyle("postalCode")}
                    />
                    {errors.postalCode && (
                      <p style={{ color: "#E63946", fontSize: "12px", marginTop: "4px" }}>
                        {errors.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              </section>

              {/* Delivery Instructions */}
              <section>
                <h2
                  style={{
                    fontSize: "20px",
                    fontFamily: "serif",
                    color: "#ffffff",
                    marginBottom: "24px",
                    fontWeight: 600,
                  }}
                >
                  Delivery Instructions
                </h2>
                <textarea
                  id="notes"
                  placeholder="Any special requests? (e.g., Leave at front door)"
                  value={form.notes}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("notes")}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  style={{
                    ...getInputStyle("notes"),
                    resize: "none",
                    height: "96px",
                  }}
                />
              </section>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="reveal">
            <div
              style={{
                backgroundColor: "#141414",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                padding: "32px",
                position: "sticky",
                top: "24px",
              }}
            >
              <h2
                style={{
                  fontSize: "20px",
                  fontFamily: "serif",
                  color: "#ffffff",
                  marginBottom: "24px",
                  fontWeight: 600,
                }}
              >
                Order Summary
              </h2>

              {/* Items List */}
              <div
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  paddingBottom: "20px",
                  marginBottom: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div
                        style={{
                          width: "64px",
                          height: "64px",
                          borderRadius: "8px",
                          overflow: "hidden",
                          backgroundColor: "#1a1a1a",
                          position: "relative",
                          flexShrink: 0,
                        }}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              opacity: 0.8,
                              mixBlendMode: "lighten",
                            }}
                          />
                        ) : (
                          <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD38kXpA_E7zetzvtn1RsAebU3jtH0uXTkP0Mfsaor4XeujHt1-IzdURghSxBVHwJROrgRqfxlFGhB5YmdqXM8B3bNVfCLvGPbzhgZoWaNRruVu5K6i3dqBl4GKvqnVYA4EjYpgpKOzdf-dMvYeYPd8mlYRRxjATI49h-dux-0NKwOPRtHEdiefNaMdcasOFo7rnKqZevy0laU9tZMo-agxrU5OoJGBo_lOySFvRDBiTOXJvSGeqB8JnHHhatycL8NwLX5BxtlTD3s"
                            alt={item.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              opacity: 0.8,
                              mixBlendMode: "lighten",
                            }}
                          />
                        )}
                        <span
                          style={{
                            position: "absolute",
                            top: "-8px",
                            right: "-8px",
                            backgroundColor: "#E63946",
                            color: "#ffffff",
                            fontSize: "11px",
                            width: "22px",
                            height: "22px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "9999px",
                            fontWeight: 600,
                          }}
                        >
                          {item.quantity}
                        </span>
                      </div>
                      <div>
                        <p
                          style={{
                            color: "#ffffff",
                            fontSize: "15px",
                            fontWeight: 500,
                            margin: "0 0 4px 0",
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          style={{
                            color: "rgba(255,255,255,0.5)",
                            fontSize: "13px",
                            margin: 0,
                          }}
                        >
                          {item.size || "Standard Size"}
                        </p>
                      </div>
                    </div>
                    <span
                      style={{
                        color: "#ffffff",
                        fontSize: "15px",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculations */}
              <div
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  paddingBottom: "20px",
                  marginBottom: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "14px",
                  }}
                >
                  <span>Subtotal</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "14px",
                  }}
                >
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? "FREE" : `₹${shippingCost}`}</span>
                </div>
              </div>

              {/* Total */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "28px",
                }}
              >
                <span
                  style={{
                    color: "#ffffff",
                    fontSize: "20px",
                    fontFamily: "serif",
                    fontWeight: 600,
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    color: "#E63946",
                    fontSize: "24px",
                    fontFamily: "serif",
                    fontWeight: 700,
                  }}
                >
                  ₹{orderTotal}
                </span>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                style={{
                  backgroundColor: "#E63946",
                  color: "#ffffff",
                  height: "56px",
                  borderRadius: "9999px",
                  border: "none",
                  width: "100%",
                  fontSize: "13px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  fontWeight: 600,
                  opacity: isSubmitting ? 0.7 : 1,
                  transform: btnHover && !isSubmitting ? "translateY(-2px)" : "translateY(0)",
                  boxShadow:
                    btnHover && !isSubmitting
                      ? "0 10px 30px rgba(230,57,70,0.15)"
                      : "none",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>{isSubmitting ? "Processing..." : "Pay with Razorpay"}</span>
              </button>

              {/* Trust Badges */}
              <div
                style={{
                  marginTop: "28px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "8px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E63946"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Secure Payment
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E63946"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Freshness Guaranteed
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#E63946"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <path d="M16 8h4l3 5v3h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  <span
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Timely Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        .page-enter {
          animation: fadeInPage 0.5s ease forwards;
        }
        @keyframes fadeInPage {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .is-hidden {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        input::placeholder,
        textarea::placeholder {
          color: rgba(255,255,255,0.35);
        }
        input:-webkit-autofill,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #0a0a0a inset !important;
          -webkit-text-fill-color: #ffffff !important;
        }
        @media (min-width: 1024px) {
          .checkout-grid {
            grid-template-columns: 7fr 5fr;
          }
        }
      `}</style>
    </div>
  );
}