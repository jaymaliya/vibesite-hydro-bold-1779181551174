"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "hb-s1-500-blue",
    name: "Series 1 – Electric Blue 500ml",
    price: 34.99,
    size: "500ml",
    color: "Electric Blue",
    colorHex: "#00d4ff",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    badge: "Best Seller",
    description: "Compact and powerful. Perfect for daily carry.",
  },
  {
    id: "hb-s1-750-blue",
    name: "Series 1 – Electric Blue 750ml",
    price: 44.99,
    size: "750ml",
    color: "Electric Blue",
    colorHex: "#00d4ff",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&q=80",
    badge: "Popular",
    description: "The flagship size. Maximum hydration on the go.",
  },
  {
    id: "hb-s1-1l-blue",
    name: "Series 1 – Electric Blue 1L",
    price: 54.99,
    size: "1L",
    color: "Electric Blue",
    colorHex: "#00d4ff",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    badge: "New",
    description: "Go the distance. Built for endurance athletes.",
  },
  {
    id: "hb-s1-500-obsidian",
    name: "Series 1 – Obsidian 500ml",
    price: 34.99,
    size: "500ml",
    color: "Obsidian",
    colorHex: "#191c1d",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80",
    badge: null,
    description: "Sleek, dark, and ready for anything.",
  },
  {
    id: "hb-s1-750-obsidian",
    name: "Series 1 – Obsidian 750ml",
    price: 44.99,
    size: "750ml",
    color: "Obsidian",
    colorHex: "#191c1d",
    image: "https://images.unsplash.com/photo-1609743522653-52354461eb27?w=600&q=80",
    badge: null,
    description: "Bold meets functional. Pure obsidian finish.",
  },
  {
    id: "hb-s1-750-frost",
    name: "Series 1 – Frost 750ml",
    price: 44.99,
    size: "750ml",
    color: "Frost",
    colorHex: "#f0f4f8",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    badge: "Limited",
    description: "Clean, crisp, and effortlessly minimal.",
  },
];

const sizes = ["All", "500ml", "750ml", "1L"];
const colors = ["All", "Electric Blue", "Obsidian", "Frost"];

export default function ShopPage() {
  const router = useRouter();
  const { addItem, totalItems } = useCart();
  const [activeSize, setActiveSize] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [cartBounce, setCartBounce] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setGridVisible(true); },
      { threshold: 0.05 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredProducts = products.filter((p) => {
    const sizeMatch = activeSize === "All" || p.size === activeSize;
    const colorMatch = activeColor === "All" || p.color === activeColor;
    const minMatch = minPrice === "" || p.price >= parseFloat(minPrice);
    const maxMatch = maxPrice === "" || p.price <= parseFloat(maxPrice);
    return sizeMatch && colorMatch && minMatch && maxMatch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      color: product.color,
      size: product.size,
      image: product.image,
    });
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const colorSwatch: Record<string, string> = {
    "Electric Blue": "#00d4ff",
    "Obsidian": "#191c1d",
    "Frost": "#ffffff",
  };

  return (
    <div
      className="page-enter"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#f8f9fa",
        color: "#191c1d",
        minHeight: "100vh",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .material-symbols-outlined {
          font-family: 'Material Symbols Outlined';
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          line-height: 1;
          letter-spacing: normal;
          text-transform: none;
          display: inline-block;
          white-space: nowrap;
          word-wrap: normal;
          direction: ltr;
          -webkit-font-feature-settings: 'liga';
          -webkit-font-smoothing: antialiased;
        }

        .page-enter {
          animation: pageEnter 0.5s ease forwards;
        }

        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .card-hover {
          transition: box-shadow 0.25s ease, transform 0.25s ease;
        }

        .card-hover:hover {
          box-shadow: 0 12px 40px rgba(0, 103, 126, 0.15);
          transform: translateY(-4px);
        }

        .btn-lift {
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 103, 126, 0.35);
        }

        .btn-lift:active {
          transform: scale(0.96);
        }

        .img-zoom img {
          transition: transform 0.4s ease;
        }

        .img-zoom:hover img {
          transform: scale(1.1);
        }

        .grid-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .grid-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .cart-bounce {
          animation: cartBounce 0.5s ease;
        }

        @keyframes cartBounce {
          0% { transform: scale(1); }
          30% { transform: scale(1.3); }
          60% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }

        .filter-chip {
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }

        input[type='number']::-webkit-inner-spin-button,
        input[type='number']::-webkit-outer-spin-button {
          -webkit-appearance: none;
        }

        .selection-bg {
          background-color: #b4ebff;
          color: #001f27;
        }
      `}</style>

      {/* TOP NAV */}
      <nav
        style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(187,201,207,0.3)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "80px",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "24px",
                fontWeight: "900",
                letterSpacing: "-0.04em",
                color: "#00677e",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px 12px",
                borderRadius: "4px",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "rgba(0,103,126,0.05)")}
              onMouseOut={(e) => (e.currentTarget.style.background = "none")}
            >
              HYDRO BOLD
            </button>
          </div>

          {/* Desktop Nav */}
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "48px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
            className="hidden md:flex"
          >
            {[
              { label: "Shop All", path: "/shop" },
              { label: "Series 1", path: "/shop" },
              { label: "Accessories", path: "/shop" },
              { label: "Our Mission", path: "/" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => router.push(item.path)}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    fontWeight: "700",
                    letterSpacing: "0.05em",
                    color: item.label === "Shop All" ? "#00677e" : "#3c494e",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px 12px",
                    borderRadius: "4px",
                    borderBottom: item.label === "Shop All" ? "2px solid #00677e" : "none",
                    transition: "color 0.2s, background 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = "#00677e";
                    e.currentTarget.style.background = "rgba(0,103,126,0.05)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = item.label === "Shop All" ? "#00677e" : "#3c494e";
                    e.currentTarget.style.background = "none";
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Action icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              aria-label="search"
              style={{
                color: "#3c494e",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px",
                borderRadius: "9999px",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "rgba(0,103,126,0.05)")}
              onMouseOut={(e) => (e.currentTarget.style.background = "none")}
            >
              <span className="material-symbols-outlined">search</span>
            </button>
            <button
              aria-label="person"
              style={{
                color: "#3c494e",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px",
                borderRadius: "9999px",
                transition: "background 0.2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "rgba(0,103,126,0.05)")}
              onMouseOut={(e) => (e.currentTarget.style.background = "none")}
            >
              <span className="material-symbols-outlined">person</span>
            </button>
            <button
              aria-label="shopping_cart"
              onClick={() => router.push("/checkout")}
              style={{
                color: "#3c494e",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px",
                borderRadius: "9999px",
                transition: "background 0.2s",
                position: "relative",
              }}
              className={cartBounce ? "cart-bounce" : ""}
              onMouseOver={(e) => (e.currentTarget.style.background = "rgba(0,103,126,0.05)")}
              onMouseOut={(e) => (e.currentTarget.style.background = "none")}
            >
              <span className="material-symbols-outlined">shopping_cart</span>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "6px",
                    right: "6px",
                    background: "#00677e",
                    color: "#fff",
                    borderRadius: "9999px",
                    width: "18px",
                    height: "18px",
                    fontSize: "11px",
                    fontWeight: "700",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px" }}>
        {/* Page Header */}
        <header style={{ marginBottom: "80px" }} className="text-center md:text-left">
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(40px, 6vw, 64px)",
              fontWeight: "800",
              letterSpacing: "-0.02em",
              lineHeight: "1.1",
              color: "#191c1d",
              marginBottom: "12px",
            }}
          >
            The Series 1 Collection
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "18px",
              fontWeight: "400",
              lineHeight: "1.6",
              color: "#3c494e",
              maxWidth: "672px",
            }}
          >
            Engineered for peak hydration. Discover our flagship line of high-performance, precision-crafted bottles designed to keep you moving.
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "24px",
          }}
        >
          {/* SIDEBAR FILTERS */}
          <aside
            className="hidden md:block"
            style={{ gridColumn: "span 3", display: "flex", flexDirection: "column", gap: "48px" }}
          >
            {/* Size Filter */}
            <div
              style={{
                borderBottom: "1px solid #bbc9cf",
                paddingBottom: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  color: "#191c1d",
                  textTransform: "uppercase",
                }}
              >
                Size
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                {["500ml", "750ml", "1L"].map((size) => (
                  <li key={size}>
                    <label
                      style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                    >
                      <input
                        type="checkbox"
                        checked={activeSize === "All" || activeSize === size}
                        onChange={() => setActiveSize(activeSize === size ? "All" : size)}
                        style={{
                          width: "16px",
                          height: "16px",
                          borderRadius: "4px",
                          accentColor: "#00677e",
                          cursor: "pointer",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "16px",
                          color: "#3c494e",
                          transition: "color 0.2s",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.color = "#00677e")}
                        onMouseOut={(e) => (e.currentTarget.style.color = "#3c494e")}
                      >
                        {size}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Filter */}
            <div
              style={{
                borderBottom: "1px solid #bbc9cf",
                paddingBottom: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  color: "#191c1d",
                  textTransform: "uppercase",
                }}
              >
                Color
              </h3>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {Object.entries(colorSwatch).map(([name, hex]) => (
                  <button
                    key={name}
                    aria-label={name}
                    onClick={() => setActiveColor(activeColor === name ? "All" : name)}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "9999px",
                      backgroundColor: hex,
                      border: activeColor === name ? "2px solid white" : "2px solid transparent",
                      outline: activeColor === name ? "2px solid #00677e" : name === "Frost" ? "2px solid #bbc9cf" : "2px solid transparent",
                      cursor: "pointer",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                      transition: "outline 0.2s, border 0.2s",
                    }}
                    onMouseOver={(e) => {
                      if (activeColor !== name) {
                        e.currentTarget.style.outline = "2px solid #6c797f";
                        e.currentTarget.style.border = "2px solid white";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeColor !== name) {
                        e.currentTarget.style.outline = name === "Frost" ? "2px solid #bbc9cf" : "2px solid transparent";
                        e.currentTarget.style.border = "2px solid transparent";
                      }
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div style={{ paddingBottom: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  color: "#191c1d",
                  textTransform: "uppercase",
                }}
              >
                Price
              </h3>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  style={{
                    width: "100%",
                    borderRadius: "4px",
                    border: "1px solid #bbc9cf",
                    backgroundColor: "#f8f9fa",
                    color: "#191c1d",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "16px",
                    height: "40px",
                    padding: "0 12px",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#00677e")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#bbc9cf")}
                />
                <span style={{ color: "#3c494e", flexShrink: 0 }}>–</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  style={{
                    width: "100%",
                    borderRadius: "4px",
                    border: "1px solid #bbc9cf",
                    backgroundColor: "#f8f9fa",
                    color: "#191c1d",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "16px",
                    height: "40px",
                    padding: "0 12px",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#00677e")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#bbc9cf")}
                />
              </div>
              <button
                onClick={() => { setMinPrice(""); setMaxPrice(""); setActiveSize("All"); setActiveColor("All"); }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#00677e",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                  textDecoration: "underline",
                }}
              >
                Clear all filters
              </button>
            </div>
          </aside>

          {/* PRODUCT GRID AREA */}
          <div style={{ gridColumn: "span 9" }} className="col-span-12 md:col-span-9">
            {/* Top Bar: Filter chips + Sort */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "24px",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              {/* Size Chips */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveSize(s)}
                    className="filter-chip"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      fontWeight: "700",
                      letterSpacing: "0.05em",
                      padding: "6px 16px",
                      borderRadius: "9999px",
                      border: "2px solid",
                      borderColor: activeSize === s ? "#00677e" : "#bbc9cf",
                      backgroundColor: activeSize === s ? "#00677e" : "transparent",
                      color: activeSize === s ? "#ffffff" : "#3c494e",
                      cursor: "pointer",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Color chips */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActiveColor(c)}
                    className="filter-chip"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      fontWeight: "700",
                      letterSpacing: "0.05em",
                      padding: "6px 16px",
                      borderRadius: "9999px",
                      border: "2px solid",
                      borderColor: activeColor === c ? "#00677e" : "#bbc9cf",
                      backgroundColor: activeColor === c ? "#00677e" : "transparent",
                      color: activeColor === c ? "#ffffff" : "#3c494e",
                      cursor: "pointer",
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Result count */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: "500",
                color: "#6c797f",
                marginBottom: "24px",
              }}
            >
              {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
            </p>

            {/* Product Grid */}
            <div
              ref={gridRef}
              className={`grid-reveal ${gridVisible ? "visible" : ""}`}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              {filteredProducts.length === 0 ? (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    textAlign: "center",
                    padding: "80px 24px",
                    color: "#6c797f",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "64px", color: "#bbc9cf" }}>
                    water_drop
                  </span>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "18px",
                      fontWeight: "600",
                      marginTop: "16px",
                      color: "#3c494e",
                    }}
                  >
                    No products match your filters.
                  </p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "#6c797f", marginTop: "8px" }}>
                    Try adjusting your selection.
                  </p>
                  <button
                    onClick={() => { setActiveSize("All"); setActiveColor("All"); setMinPrice(""); setMaxPrice(""); }}
                    style={{
                      marginTop: "24px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "14px",
                      fontWeight: "700",
                      padding: "12px 24px",
                      borderRadius: "9999px",
                      background: "#00677e",
                      color: "#fff",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    added={!!addedItems[product.id]}
                    onAddToCart={() => handleAddToCart(product)}
                    onViewDetails={() => router.push("/product")}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #e1e3e4",
          backgroundColor: "#191c1d",
          color: "#f8f9fa",
          padding: "48px 24px",
          marginTop: "80px",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "24px",
              fontWeight: "900",
              letterSpacing: "-0.04em",
              color: "#3cd7ff",
            }}
          >
            HYDRO BOLD
          </span>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#6c797f", textAlign: "center" }}>
            © 2024 Hydro Bold. Engineered for peak hydration.
          </p>
        </div>
      </footer>
    </div>
  );
}

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    size: string;
    color: string;
    colorHex: string;
    image: string;
    badge: string | null;
    description: string;
  };
  index: number;
  added: boolean;
  onAddToCart: () => void;
  onViewDetails: () => void;
}

function ProductCard({ product, index, added, onAddToCart, onViewDetails }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="card-hover"
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        overflow: "hidden",
        border: "1px solid #e7e8e9",
        display: "flex",
        flexDirection: "column",
        animationDelay: `${index * 0.08}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div
        className="img-zoom"
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#e1e3e4",
          height: "260px",
          cursor: "pointer",
        }}
        onClick={onViewDetails}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.1)" : "scale(1)",
          }}
        />

        {/* Badge */}
        {product.badge && (
          <span
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              backgroundColor: "#00677e",
              color: "#ffffff",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "4px 10px",
              borderRadius: "9999px",
            }}
          >
            {product.badge}
          </span>
        )}

        {/* Color dot */}
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            right: "12px",
            width: "20px",
            height: "20px",
            borderRadius: "9999px",
            backgroundColor: product.colorHex,
            border: "2px solid white",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <h3
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              fontWeight: "600",
              lineHeight: "1.3",
              color: "#191c1d",
              flex: 1,
              marginRight: "12px",
            }}
          >
            {product.name}
          </h3>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "18px",
              fontWeight: "700",
              color: "#00677e",
              flexShrink: 0,
            }}
          >
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            fontWeight: "400",
            color: "#6c797f",
            lineHeight: "1.5",
          }}
        >
          {product.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "4px" }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: "500",
              color: "#00677e",
              backgroundColor: "#b4ebff",
              borderRadius: "4px",
              padding: "2px 8px",
            }}
          >
            {product.size}
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: "500",
              color: "#3c494e",
              backgroundColor: "#edeeef",
              borderRadius: "4px",
              padding: "2px 8px",
            }}
          >
            {product.color}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
          <button
            onClick={onAddToCart}
            className="btn-lift"
            style={{
              flex: 1,
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: "700",
              letterSpacing: "0.03em",
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              backgroundColor: added ? "#3cd7ff" : "#00677e",
              color: "#ffffff",
              transition: "background-color 0.3s ease, transform 0.15s ease",
            }}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
          <button
            onClick={onViewDetails}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: "600",
              padding: "10px 14px",
              borderRadius: "8px",
              border: "2px solid #e1e3e4",
              backgroundColor: "transparent",
              color: "#3c494e",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "#00677e";
              e.currentTarget.style.color = "#00677e";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "#e1e3e4";
              e.currentTarget.style.color = "#3c494e";
            }}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}