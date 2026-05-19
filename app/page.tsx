"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const product = {
    id: "hydro-bold-1",
    name: "Hydro Bold Water Bottle",
    price: 34.99,
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80",
    color: "Translucent Blue",
    size: "32oz",
  };

  const handleAddToCart = () => {
    addItem({ ...product, quantity: 1 });
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    addItem({ ...product, quantity: 1 });
    router.push("/checkout");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        * { font-family: 'Inter', sans-serif; }

        body {
          background-color: #f8f9fa;
          color: #191c1d;
          -webkit-font-smoothing: antialiased;
        }

        ::selection {
          background-color: #b4ebff;
          color: #001f27;
        }

        .page-enter {
          animation: pageEnter 0.7s ease forwards;
        }
        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn-lift:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0,103,126,0.35);
        }
        .btn-lift:active {
          transform: translateY(0);
        }

        .card-hover {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .card-hover:hover {
          transform: scale(1.03);
          box-shadow: 0 12px 32px rgba(0,103,126,0.18);
        }

        .nav-link {
          position: relative;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.04em;
          color: #3c494e;
          transition: color 0.2s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0; bottom: -2px;
          width: 0; height: 2px;
          background: #00677e;
          transition: width 0.25s ease;
        }
        .nav-link:hover { color: #00677e; }
        .nav-link:hover::after { width: 100%; }

        .hero-gradient {
          background: linear-gradient(135deg, #001f27 0%, #00677e 40%, #00d4ff 100%);
        }

        .feature-icon {
          width: 52px; height: 52px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: #b4ebff;
          color: #00677e;
          font-size: 26px;
          transition: background 0.2s, transform 0.2s;
        }
        .card-hover:hover .feature-icon {
          background: #00677e;
          color: #ffffff;
          transform: scale(1.1);
        }

        .testimonial-card {
          background: #ffffff;
          border: 1px solid #bbc9cf40;
          border-radius: 16px;
          padding: 28px;
          transition: box-shadow 0.25s;
        }
        .testimonial-card:hover {
          box-shadow: 0 8px 28px rgba(0,103,126,0.12);
        }

        .star { color: #f59e0b; font-size: 18px; }

        .cart-drawer {
          position: fixed;
          top: 0; right: 0;
          width: 360px; height: 100%;
          background: #ffffff;
          box-shadow: -4px 0 24px rgba(0,0,0,0.15);
          z-index: 9999;
          transform: translateX(100%);
          transition: transform 0.35s ease;
          display: flex; flex-direction: column;
        }
        .cart-drawer.open {
          transform: translateX(0);
        }
        .cart-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 9998;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s;
        }
        .cart-overlay.open {
          opacity: 1;
          pointer-events: all;
        }

        .badge {
          position: absolute;
          top: -6px; right: -8px;
          background: #00677e;
          color: #fff;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 700;
          min-width: 18px; height: 18px;
          display: flex; align-items: center; justify-content: center;
          padding: 0 4px;
        }

        .product-img-glow {
          filter: drop-shadow(0 16px 40px rgba(0,212,255,0.4));
          transition: filter 0.3s;
        }
        .product-img-glow:hover {
          filter: drop-shadow(0 20px 60px rgba(0,212,255,0.6));
        }

        @media (max-width: 768px) {
          .cart-drawer { width: 100%; }
        }
      `}</style>

      <div className="page-enter" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>

        {/* Cart Overlay */}
        <div
          className={`cart-overlay ${cartOpen ? "open" : ""}`}
          onClick={() => setCartOpen(false)}
        />

        {/* Cart Drawer */}
        <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
          <div style={{ padding: "24px", borderBottom: "1px solid #e1e3e4", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#191c1d" }}>Your Cart</h2>
            <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: "#6c797f" }}>✕</button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
            {items.length === 0 ? (
              <div style={{ textAlign: "center", padding: "48px 0", color: "#6c797f" }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>🧴</div>
                <p style={{ fontWeight: 500 }}>Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: "12px", marginBottom: "16px", padding: "12px", background: "#f3f4f5", borderRadius: "12px" }}>
                  {item.image && (
                    <img src={item.image} alt={item.name} style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "8px" }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: "14px", color: "#191c1d" }}>{item.name}</p>
                    {item.color && <p style={{ fontSize: "12px", color: "#6c797f" }}>{item.color}</p>}
                    <p style={{ fontWeight: 700, color: "#00677e", fontSize: "15px" }}>${item.price.toFixed(2)}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontSize: "13px", color: "#3c494e" }}>×{item.quantity}</span>
                    <button onClick={() => removeItem(item.id)} style={{ background: "#ffdad6", color: "#ba1a1a", border: "none", borderRadius: "6px", padding: "2px 8px", cursor: "pointer", fontSize: "12px" }}>Remove</button>
                  </div>
                </div>
              ))
            )}
          </div>
          {items.length > 0 && (
            <div style={{ padding: "20px 24px", borderTop: "1px solid #e1e3e4" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                <span style={{ fontWeight: 600, color: "#3c494e" }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: "20px", color: "#00677e" }}>${totalPrice.toFixed(2)}</span>
              </div>
              <button
                className="btn-lift"
                onClick={() => { setCartOpen(false); router.push("/checkout"); }}
                style={{ width: "100%", background: "#00677e", color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontWeight: 700, fontSize: "16px", cursor: "pointer" }}
              >
                Checkout
              </button>
              <button
                onClick={clearCart}
                style={{ width: "100%", marginTop: "8px", background: "none", color: "#6c797f", border: "1px solid #bbc9cf", borderRadius: "12px", padding: "10px", fontWeight: 500, fontSize: "14px", cursor: "pointer" }}
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.80)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(187,201,207,0.3)",
            boxShadow: scrolled ? "0 2px 12px rgba(0,0,0,0.07)" : "0 1px 4px rgba(0,0,0,0.04)",
            transition: "all 0.3s",
          }}
        >
          <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "80px" }}>
            {/* Brand */}
            <button
              onClick={() => router.push("/")}
              style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "none", cursor: "pointer" }}
            >
              <div style={{
                width: "40px", height: "40px", borderRadius: "8px",
                background: "linear-gradient(135deg, #00677e, #00d4ff)",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "transform 0.3s",
              }}>
                <span style={{ fontSize: "22px" }}>💧</span>
              </div>
              <span style={{ fontSize: "20px", fontWeight: 800, color: "#00677e", letterSpacing: "-0.02em" }}>Hydro Bold</span>
            </button>

            {/* Desktop Nav */}
            <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="hidden md:flex">
              <button onClick={() => router.push("/shop")} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>Shop</button>
              <button onClick={() => router.push("/shop")} className="nav-link" style={{ background: "none", border: "none", cursor: "pointer" }}>Products</button>
              <a href="#features" className="nav-link">Features</a>
              <a href="#testimonials" className="nav-link">Reviews</a>
            </div>

            {/* Right Actions */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button
                onClick={() => setCartOpen(true)}
                style={{ position: "relative", background: "none", border: "none", cursor: "pointer", padding: "8px", borderRadius: "50%", transition: "background 0.2s" }}
              >
                <span style={{ fontSize: "22px" }}>🛒</span>
                {totalItems > 0 && <span className="badge">{totalItems}</span>}
              </button>
              <button
                className="btn-lift"
                onClick={() => router.push("/shop")}
                style={{ background: "#00677e", color: "#fff", border: "none", borderRadius: "999px", padding: "10px 22px", fontWeight: 700, fontSize: "14px", letterSpacing: "0.04em", cursor: "pointer" }}
              >
                Shop Now
              </button>
              {/* Mobile menu toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: "5px" }}
                className="md:hidden"
              >
                <span style={{ width: "22px", height: "2px", background: "#3c494e", display: "block", transition: "transform 0.2s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
                <span style={{ width: "22px", height: "2px", background: "#3c494e", display: "block", opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s" }} />
                <span style={{ width: "22px", height: "2px", background: "#3c494e", display: "block", transition: "transform 0.2s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {menuOpen && (
            <div style={{ backgroundColor: "rgba(255,255,255,0.98)", borderTop: "1px solid #e1e3e4", padding: "16px 24px 24px" }}>
              {["Shop", "Products", "Features", "Reviews"].map((item) => (
                <button
                  key={item}
                  onClick={() => { setMenuOpen(false); item === "Shop" || item === "Products" ? router.push("/shop") : null; }}
                  style={{ display: "block", width: "100%", textAlign: "left", padding: "12px 0", fontWeight: 600, fontSize: "16px", color: "#3c494e", background: "none", border: "none", borderBottom: "1px solid #f3f4f5", cursor: "pointer" }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </header>

        {/* HERO SECTION */}
        <section className="hero-gradient" style={{ minHeight: "90vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
          {/* Background decor */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 50%, rgba(0,212,255,0.15) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(0,212,255,0.08)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "-60px", left: "10%", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(0,103,126,0.15)", pointerEvents: "none" }} />

          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}
            className="grid-cols-1 md:grid-cols-2">
            {/* Hero Text */}
            <div style={{ zIndex: 1 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,212,255,0.15)", border: "1px solid rgba(0,212,255,0.3)", borderRadius: "999px", padding: "6px 16px", marginBottom: "24px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00d4ff", display: "inline-block", animation: "pulse 2s infinite" }} />
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#00d4ff", letterSpacing: "0.08em", textTransform: "uppercase" }}>New Drop 2025</span>
              </div>
              <h1 style={{ fontSize: "clamp(40px,6vw,72px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#ffffff", marginBottom: "24px" }}>
                Hydration
                <br />
                <span style={{ color: "#00d4ff" }}>Engineered</span>
                <br />
                for Action
              </h1>
              <p style={{ fontSize: "18px", lineHeight: 1.65, color: "rgba(255,255,255,0.75)", marginBottom: "40px", maxWidth: "480px" }}>
                Meet the Hydro Bold — a translucent bright blue bottle with a royal blue flip-top lid and an ergonomic textured grip designed for athletes, adventurers, and everyday heroes.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button
                  className="btn-lift"
                  onClick={() => router.push("/shop")}
                  style={{ background: "#00d4ff", color: "#001f27", border: "none", borderRadius: "999px", padding: "16px 36px", fontWeight: 800, fontSize: "16px", letterSpacing: "0.02em", cursor: "pointer" }}
                >
                  Shop Now
                </button>
                <button
                  className="btn-lift"
                  onClick={handleAddToCart}
                  style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", border: "2px solid rgba(255,255,255,0.3)", borderRadius: "999px", padding: "16px 36px", fontWeight: 700, fontSize: "16px", cursor: "pointer", backdropFilter: "blur(8px)" }}
                >
                  Add to Cart
                </button>
              </div>
              <div style={{ display: "flex", gap: "32px", marginTop: "48px" }}>
                {[{ val: "32oz", label: "Capacity" }, { val: "BPA Free", label: "Material" }, { val: "24h", label: "Cold Retention" }].map((stat) => (
                  <div key={stat.label}>
                    <div style={{ fontSize: "22px", fontWeight: 800, color: "#00d4ff" }}>{stat.val}</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.55)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Product Image */}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1 }}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", inset: "-40px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)", animation: "spin 8s linear infinite" }} />
                <img
                  src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=80"
                  alt="Hydro Bold Water Bottle"
                  className="product-img-glow"
                  style={{ width: "340px", maxWidth: "90vw", borderRadius: "24px", position: "relative", zIndex: 2 }}
                />
                {/* Floating tag */}
                <div style={{ position: "absolute", top: "20px", right: "-20px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "16px", padding: "12px 18px", zIndex: 3 }}>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)", fontWeight: 600, textTransform: "uppercase" }}>Price</div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#00d4ff" }}>$34.99</div>
                </div>
                {/* Rating tag */}
                <div style={{ position: "absolute", bottom: "30px", left: "-20px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "16px", padding: "10px 16px", zIndex: 3 }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "2px" }}>
                    {"★★★★★".split("").map((s, i) => <span key={i} style={{ color: "#f59e0b", fontSize: "14px" }}>{s}</span>)}
                  </div>
                  <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>4.9 / 5.0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Wave divider */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
            <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
              <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f8f9fa" />
            </svg>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" style={{ padding: "96px 24px", backgroundColor: "#f8f9fa" }}>
          <div className="reveal" style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#00677e" }}>Why Hydro Bold</span>
              <h2 style={{ fontSize: "clamp(32px,5vw,48px)", fontWeight: 800, color: "#191c1d", marginTop: "12px", marginBottom: "16px", letterSpacing: "-0.02em" }}>
                Built Different
              </h2>
              <p style={{ fontSize: "18px", color: "#3c494e", maxWidth: "560px", margin: "0 auto", lineHeight: 1.6 }}>
                Every curve, every material, every detail is engineered to keep you performing at your peak.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
              {[
                { icon: "💧", title: "Translucent Blue Body", desc: "Hydration-level visibility at a glance through the stunning bright blue translucent plastic." },
                { icon: "🔵", title: "Royal Blue Flip-Top Lid", desc: "One-handed operation with a secure-seal flip-top lid rated for leak-proof performance." },
                { icon: "✋", title: "Ergonomic Texture", desc: "Precision-engineered grip ridges give you confident hold during intense workouts or hikes." },
                { icon: "❄️", title: "24-Hour Cold Retention", desc: "Double-wall insulation keeps your water ice cold for 24 hours, hot for 12." },
                { icon: "🌿", title: "BPA-Free Plastic", desc: "100% food-grade, BPA-free materials — safe for you, kinder to the planet." },
                { icon: "🏋️", title: "Sport-Ready Design", desc: "Fits standard cup holders, gym bags, and hydration belts. Ready for any adventure." },
              ].map((feat) => (
                <div key={feat.title} className="card-hover" style={{ background: "#ffffff", borderRadius: "20px", padding: "32px 28px", border: "1px solid #e1e3e4" }}>
                  <div className="feature-icon" style={{ marginBottom: "20px" }}>
                    <span style={{ fontSize: "26px" }}>{feat.icon}</span>
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#191c1d", marginBottom: "10px" }}>{feat.title}</h3>
                  <p style={{ fontSize: "15px", color: "#6c797f", lineHeight: 1.6 }}>{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT SPOTLIGHT */}
        <section style={{ padding: "96px 24px", background: "linear-gradient(180deg, #f8f9fa 0%, #e1f4fa 100%)" }}>
          <div className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}
            >
            <div>
              <img
                src="https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&auto=format&fit=crop&q=80"
                alt="Hydro Bold in action"
                style={{ width: "100%", borderRadius: "28px", objectFit: "cover", aspectRatio: "4/5", boxShadow: "0 24px 64px rgba(0,103,126,0.2)" }}
              />
            </div>
            <div>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#00677e" }}>The Bottle</span>
              <h2 style={{ fontSize: "clamp(30px,4vw,44px)", fontWeight: 800, color: "#191c1d", marginTop: "12px", marginBottom: "20px", letterSpacing: "-0.02em" }}>
                Your Sidekick.<br />Every Rep. Every Mile.
              </h2>
              <p style={{ fontSize: "17px", color: "#3c494e", lineHeight: 1.7, marginBottom: "32px" }}>
                The Hydro Bold isn't just a water bottle — it's a commitment to staying fueled. Crafted with a translucent bright blue body and royal blue flip-top lid, it looks as bold as it performs.
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 40px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {["Textured ergonomic grip for secure handling", "Wide-mouth opening for easy ice + cleaning", "Stain and odor resistant interior coating", "Available in 24oz and 32oz sizes"].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "16px", color: "#3c494e" }}>
                    <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#b4ebff", color: "#00677e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button
                  className="btn-lift"
                  onClick={handleBuyNow}
                  style={{ background: "#00677e", color: "#fff", border: "none", borderRadius: "999px", padding: "14px 32px", fontWeight: 800, fontSize: "15px", cursor: "pointer" }}
                >
                  Buy Now — $34.99
                </button>
                <button
                  onClick={() => router.push("/product")}
                  style={{ background: "none", color: "#00677e", border: "2px solid #00677e", borderRadius: "999px", padding: "14px 32px", fontWeight: 700, fontSize: "15px", cursor: "pointer", transition: "background 0.2s, color 0.2s" }}
                  onMouseOver={(e) => { (e.target as HTMLButtonElement).style.background = "#00677e"; (e.target as HTMLButtonElement).style.color = "#fff"; }}
                  onMouseOut={(e) => { (e.target as HTMLButtonElement).style.background = "none"; (e.target as HTMLButtonElement).style.color = "#00677e"; }}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" style={{ padding: "96px 24px", backgroundColor: "#f8f9fa" }}>
          <div className="reveal" style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#00677e" }}>Real Reviews</span>
              <h2 style={{ fontSize: "clamp(32px,5vw,48px)", fontWeight: 800, color: "#191c1d", marginTop: "12px", letterSpacing: "-0.02em" }}>
                What Athletes Are Saying
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              {[
                { name: "Jordan M.", role: "Marathon Runner", text: "The grip on this thing is unreal. I never drop it during a run, and it keeps my water cold for my entire 4-hour training sessions.", rating: 5 },
                { name: "Casey L.", role: "CrossFit Coach", text: "I've tried dozens of bottles. Hydro Bold is on another level — the flip-top lid is smooth, durable, and the translucent design is stunning.", rating: 5 },
                { name: "Alex R.", role: "Hiker & Adventurer", text: "Took it on a 3-day trail. Held up perfectly. The ergonomic texture made all the difference on steep descents. Absolutely love it.", rating: 5 },
                { name: "Sam T.", role: "Yoga Instructor", text: "Sleek, functional, and beautiful. The royal blue lid matches my mat perfectly. My students ask about it every single class!", rating: 5 },
                { name: "Morgan K.", role: "Cyclist", text: "Fits my bike cage perfectly, looks amazing, and the cold retention is legit. Worth every penny.", rating: 5 },
                { name: "Riley B.", role: "Gym Enthusiast", text: "Finally a bottle that doesn't smell after a week. The interior coating is a game changer. And it looks incredible.", rating: 5 },
              ].map((t) => (
                <div key={t.name} className="testimonial-card card-hover">
                  <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                    {"★★★★★".split("").slice(0, t.rating).map((s, i) => (
                      <span key={i} className="star">{s}</span>
                    ))}
                  </div>
                  <p style={{ fontSize: "15px", color: "#3c494e", lineHeight: 1.65, marginBottom: "20px" }}>"{t.text}"</p>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "#191c1d" }}>{t.name}</div>
                    <div style={{ fontSize: "12px", color: "#00677e", fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="reveal" style={{ padding: "80px 24px" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", background: "linear-gradient(135deg, #001f27 0%, #00677e 60%, #00d4ff 100%)", borderRadius: "32px", padding: "64px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "220px", height: "220px", borderRadius: "50%", background: "rgba(0,212,255,0.12)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "-40px", left: "-40px", width: "160px", height: "160px", borderRadius: "50%", background: "rgba(0,103,126,0.2)", pointerEvents: "none" }} />
            <h2 style={{ fontSize: "clamp(28px,5vw,48px)", fontWeight: 900, color: "#ffffff", marginBottom: "16px", letterSpacing: "-0.02em", position: "relative" }}>
              Ready to Hydrate Boldly?
            </h2>
            <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.75)", marginBottom: "40px", position: "relative" }}>
              Join 50,000+ athletes who chose Hydro Bold. Free shipping on orders over $50.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
              <button
                className="btn-lift"
                onClick={() => router.push("/shop")}
                style={{ background: "#00d4ff", color: "#001f27", border: "none", borderRadius: "999px", padding: "16px 40px", fontWeight: 800, fontSize: "16px", cursor: "pointer" }}
              >
                Shop Now
              </button>
              <button
                className="btn-lift"
                onClick={handleAddToCart}
                style={{ background: "rgba(255,255,255,0.15)", color: "#ffffff", border: "2px solid rgba(255,255,255,0.4)", borderRadius: "999px", padding: "16px 40px", fontWeight: 700, fontSize: "16px", cursor: "pointer", backdropFilter: "blur(8px)" }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ background: "#191c1d", color: "rgba(255,255,255,0.65)", padding: "64px 24px 32px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "48px" }}>
              <div>
                <button onClick={() => router.push("/")} style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "none", cursor: "pointer", marginBottom: "16px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "linear-gradient(135deg, #00677e, #00d4ff)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "18px" }}>💧</span>
                  </div>
                  <span style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff" }}>Hydro Bold</span>
                </button>
                <p style={{ fontSize: "14px", lineHeight: 1.65, color: "rgba(255,255,255,0.5)" }}>
                  Hydration engineered for action. Designed for the bold.
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Shop</h4>
                {["All Products", "Water Bottles", "Accessories", "New Arrivals"].map((l) => (
                  <button key={l} onClick={() => router.push("/shop")} style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "rgba(255,255,255,0.55)", background: "none", border: "none", cursor: "pointer", textAlign: "left", transition: "color 0.2s" }}
                    onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#00d4ff")}
                    onMouseOut={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")}
                  >{l}</button>
                ))}
              </div>
              <div>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Company</h4>
                {["About", "Sustainability", "Blog", "Careers"].map((l) => (
                  <button key={l} onClick={() => router.push("/")} style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "rgba(255,255,255,0.55)", background: "none", border: "none", cursor: "pointer", textAlign: "left", transition: "color 0.2s" }}
                    onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#00d4ff")}
                    onMouseOut={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")}
                  >{l}</button>
                ))}
              </div>
              <div>
                <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Support</h4>
                {["FAQ", "Shipping", "Returns", "Contact Us"].map((l) => (
                  <button key={l} onClick={() => router.push("/")} style={{ display: "block", marginBottom: "10px", fontSize: "14px", color: "rgba(255,255,255,0.55)", background: "none", border: "none", cursor: "pointer", textAlign: "left", transition: "color 0.2s" }}
                    onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#00d4ff")}
                    onMouseOut={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)")}
                  >{l}</button>
                ))}
              </div>
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>© 2025 Hydro Bold. All rights reserved.</p>
              <div style={{ display: "flex", gap: "20px" }}>
                {["Privacy Policy", "Terms of Service"].map((l) => (
                  <button key={l} onClick={() => router.push("/")} style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", transition: "color 0.2s" }}
                    onMouseOver={(e) => ((e.target as HTMLElement).style.color = "#00d4ff")}
                    onMouseOut={(e) => ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.4)")}
                  >{l}</button>
                ))}
              </div>
            </div>
          </div>
        </footer>

        {/* Inline keyframe for pulse */}
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.2); }
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @media (max-width: 768px) {
            section > div[style*="grid-template-columns: 1fr 1fr"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

      </div>
    </>
  );
}