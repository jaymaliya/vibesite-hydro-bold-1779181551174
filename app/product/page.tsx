"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

const product = {
  id: "hydro-bold-bottle-001",
  name: "Hydro Bold Pro Bottle",
  price: 1299,
  originalPrice: 1899,
  description:
    "Experience hydration reimagined. The Hydro Bold Pro Bottle features a stunning translucent bright blue body with a royal blue flip-top lid and a textured ergonomic grip that keeps your bottle secure during any adventure. Built for athletes, adventurers, and everyday warriors.",
  features: [
    "Translucent bright blue BPA-free Tritan plastic",
    "Royal blue secure flip-top lid with leak-proof seal",
    "Textured ergonomic body for superior grip",
    "Double-wall insulation keeps cold 24hrs, hot 12hrs",
    "Wide-mouth opening for easy filling and cleaning",
    "Capacity: 750ml / 25oz",
  ],
};

const images = [
  "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
  "https://images.unsplash.com/photo-1610824352934-c10d87b700cc?w=800&q=80",
  "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80",
  "https://images.unsplash.com/photo-1575377427642-087cf684ad64?w=800&q=80",
];

const colors = [
  { name: "Ocean Blue", value: "#1a6eb5", label: "Ocean Blue" },
  { name: "Teal Tide", value: "#00677e", label: "Teal Tide" },
  { name: "Deep Navy", value: "#435b9f", label: "Deep Navy" },
  { name: "Glacier White", value: "#e8f4f8", label: "Glacier White" },
];

const reviews = [
  {
    name: "Aryan Mehta",
    rating: 5,
    date: "March 2024",
    text: "Absolutely love this bottle! The grip is perfect for my morning runs and it keeps my water cold for the entire day. The blue color looks stunning in person.",
    avatar: "AM",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    date: "February 2024",
    text: "Best water bottle I've ever owned. The flip-top lid is so convenient and never leaks. I take it everywhere — gym, office, hiking. Worth every rupee!",
    avatar: "PS",
  },
  {
    name: "Rohan Verma",
    rating: 4,
    date: "January 2024",
    text: "Great quality and design. The ergonomic texture really makes a difference. Looks exactly like in the pictures. Would definitely recommend to friends.",
    avatar: "RV",
  },
];

export default function ProductPage() {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      color: selectedColor.name,
      image: images[0],
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!razorpayLoaded) {
      router.push("/checkout");
      return;
    }
    const options = {
      key: "rzp_test_",
      amount: product.price * quantity * 100,
      currency: "INR",
      name: "Hydro Bold",
      description: product.name,
      image: images[0],
      handler: function () {
        router.push("/checkout");
      },
      prefill: {
        name: "",
        email: "",
        contact: "",
      },
      theme: {
        color: "#00677e",
      },
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{
          color: i < rating ? "#f59e0b" : "#d1d5db",
          fontSize: "18px",
        }}
      >
        ★
      </span>
    ));
  };

  return (
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh", fontFamily: "Inter, sans-serif", color: "#191c1d" }}>
      {/* Navigation */}
      <nav
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #bbc9cf",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00677e, #435b9f)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>H</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: "20px", color: "#00677e", letterSpacing: "-0.5px" }}>
              Hydro Bold
            </span>
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px 16px",
                color: "#3c494e",
                fontWeight: 500,
                fontSize: "15px",
                borderRadius: "8px",
              }}
            >
              Shop
            </button>
            <button
              onClick={() => router.push("/checkout")}
              style={{
                backgroundColor: "#00677e",
                color: "#ffffff",
                border: "none",
                cursor: "pointer",
                padding: "8px 20px",
                borderRadius: "24px",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "16px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#3c494e" }}>
          <button
            onClick={() => router.push("/")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#00677e", fontSize: "14px" }}
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => router.push("/shop")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#00677e", fontSize: "14px" }}
          >
            Shop
          </button>
          <span>/</span>
          <span style={{ color: "#191c1d", fontWeight: 500 }}>{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px 64px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="product-grid"
        >
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <div
              style={{
                backgroundColor: "#e8f4f8",
                borderRadius: "20px",
                overflow: "hidden",
                aspectRatio: "1/1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "16px",
                border: "2px solid #bbc9cf",
              }}
            >
              <img
                src={images[selectedImage]}
                alt={`${product.name} view ${selectedImage + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "opacity 0.3s ease",
                }}
              />
            </div>

            {/* Thumbnails */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    backgroundColor: "#e8f4f8",
                    border: selectedImage === idx ? "2px solid #00677e" : "2px solid #bbc9cf",
                    borderRadius: "12px",
                    overflow: "hidden",
                    aspectRatio: "1/1",
                    cursor: "pointer",
                    padding: 0,
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div style={{ paddingTop: "8px" }}>
            {/* Badge */}
            <div
              style={{
                display: "inline-block",
                backgroundColor: "#00696f20",
                color: "#00696f",
                padding: "4px 12px",
                borderRadius: "24px",
                fontSize: "12px",
                fontWeight: 600,
                marginBottom: "12px",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              Best Seller
            </div>

            <h1
              style={{
                fontSize: "32px",
                fontWeight: 800,
                color: "#191c1d",
                lineHeight: 1.2,
                marginBottom: "8px",
                letterSpacing: "-0.5px",
              }}
            >
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
              <div style={{ display: "flex" }}>{renderStars(5)}</div>
              <span style={{ color: "#3c494e", fontSize: "14px" }}>(4.8) · 127 reviews</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "24px" }}>
              <span style={{ fontSize: "36px", fontWeight: 800, color: "#00677e" }}>
                ₹{product.price.toLocaleString()}
              </span>
              <span
                style={{
                  fontSize: "20px",
                  color: "#3c494e",
                  textDecoration: "line-through",
                  fontWeight: 500,
                }}
              >
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span
                style={{
                  backgroundColor: "#dc262620",
                  color: "#dc2626",
                  padding: "2px 10px",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                32% OFF
              </span>
            </div>

            <p style={{ color: "#3c494e", fontSize: "15px", lineHeight: 1.7, marginBottom: "28px" }}>
              {product.description}
            </p>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "#bbc9cf", marginBottom: "24px" }} />

            {/* Color Selection */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <span style={{ fontWeight: 600, fontSize: "15px", color: "#191c1d" }}>Color:</span>
                <span style={{ color: "#3c494e", fontSize: "15px" }}>{selectedColor.label}</span>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    title={color.label}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      backgroundColor: color.value,
                      border:
                        selectedColor.name === color.name
                          ? "3px solid #00677e"
                          : "2px solid #bbc9cf",
                      cursor: "pointer",
                      outline:
                        selectedColor.name === color.name
                          ? "3px solid #00677e40"
                          : "none",
                      transition: "all 0.2s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: "28px" }}>
              <span style={{ fontWeight: 600, fontSize: "15px", color: "#191c1d", display: "block", marginBottom: "12px" }}>
                Quantity
              </span>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "2px solid #bbc9cf",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    width: "44px",
                    height: "44px",
                    border: "none",
                    backgroundColor: "#edeeef",
                    cursor: "pointer",
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "#191c1d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  −
                </button>
                <span
                  style={{
                    width: "56px",
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: "17px",
                    color: "#191c1d",
                  }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    width: "44px",
                    height: "44px",
                    border: "none",
                    backgroundColor: "#edeeef",
                    cursor: "pointer",
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "#191c1d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
              <button
                onClick={handleAddToCart}
                style={{
                  flex: 1,
                  padding: "14px 24px",
                  borderRadius: "12px",
                  border: "2px solid #00677e",
                  backgroundColor: addedToCart ? "#00677e" : "transparent",
                  color: addedToCart ? "#ffffff" : "#00677e",
                  fontWeight: 700,
                  fontSize: "15px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {addedToCart ? "✓ Added!" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                style={{
                  flex: 1,
                  padding: "14px 24px",
                  borderRadius: "12px",
                  border: "none",
                  background: "linear-gradient(135deg, #00677e, #435b9f)",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "15px",
                  cursor: "pointer",
                  transition: "opacity 0.2s ease",
                  fontFamily: "Inter, sans-serif",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "12px",
              }}
            >
              {[
                { icon: "🚚", text: "Free Delivery", sub: "Orders above ₹499" },
                { icon: "↩️", text: "Easy Returns", sub: "30-day policy" },
                { icon: "🔒", text: "Secure Pay", sub: "100% safe" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  style={{
                    backgroundColor: "#ffffff",
                    borderRadius: "10px",
                    padding: "12px",
                    textAlign: "center",
                    border: "1px solid #edeeef",
                  }}
                >
                  <div style={{ fontSize: "20px", marginBottom: "4px" }}>{badge.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: "12px", color: "#191c1d" }}>{badge.text}</div>
                  <div style={{ fontSize: "11px", color: "#3c494e" }}>{badge.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div
          style={{
            marginTop: "64px",
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            padding: "40px",
            border: "1px solid #edeeef",
          }}
        >
          <h2
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#191c1d",
              marginBottom: "28px",
              letterSpacing: "-0.3px",
            }}
          >
            Product Features
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {product.features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "16px",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "12px",
                  border: "1px solid #edeeef",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    backgroundColor: "#00677e20",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "1px",
                  }}
                >
                  <span style={{ color: "#00677e", fontSize: "14px", fontWeight: 700 }}>✓</span>
                </div>
                <span style={{ color: "#3c494e", fontSize: "14px", lineHeight: 1.5, fontWeight: 500 }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div style={{ marginTop: "64px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "32px",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#191c1d",
                  letterSpacing: "-0.3px",
                  marginBottom: "4px",
                }}
              >
                Customer Reviews
              </h2>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ display: "flex" }}>{renderStars(5)}</div>
                <span style={{ color: "#3c494e", fontSize: "15px", fontWeight: 500 }}>4.8 out of 5 · 127 reviews</span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#00677e",
                color: "#ffffff",
                padding: "12px 24px",
                borderRadius: "24px",
                fontWeight: 600,
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>⭐</span>
              <span>4.8 / 5</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {reviews.map((review, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "16px",
                  padding: "28px",
                  border: "1px solid #edeeef",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex" }}>{renderStars(review.rating)}</div>

                {/* Review Text */}
                <p style={{ color: "#3c494e", fontSize: "14px", lineHeight: 1.7, flex: 1 }}>
                  "{review.text}"
                </p>

                {/* Reviewer */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #00677e, #435b9f)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: "14px",
                      flexShrink: 0,
                    }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "#191c1d" }}>{review.name}</div>
                    <div style={{ fontSize: "12px", color: "#3c494e" }}>Verified Purchase · {review.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related CTA */}
        <div
          style={{
            marginTop: "64px",
            background: "linear-gradient(135deg, #00677e, #435b9f)",
            borderRadius: "24px",
            padding: "48px",
            textAlign: "center",
            color: "#ffffff",
          }}
        >
          <h2
            style={{
              fontSize: "30px",
              fontWeight: 800,
              marginBottom: "12px",
              letterSpacing: "-0.5px",
            }}
          >
            Explore Our Full Collection
          </h2>
          <p style={{ fontSize: "16px", opacity: 0.85, marginBottom: "28px", maxWidth: "480px", margin: "0 auto 28px" }}>
            Discover more hydration gear engineered for those who push their limits every day.
          </p>
          <button
            onClick={() => router.push("/shop")}
            style={{
              backgroundColor: "#ffffff",
              color: "#00677e",
              border: "none",
              padding: "14px 36px",
              borderRadius: "24px",
              fontWeight: 700,
              fontSize: "16px",
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
              transition: "transform 0.2s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Shop Now
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#2e3132",
          color: "#f0f1f2",
          padding: "40px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#ffffff",
              fontWeight: 800,
              fontSize: "22px",
              marginBottom: "12px",
              display: "block",
              margin: "0 auto 12px",
            }}
          >
            Hydro Bold
          </button>
          <p style={{ color: "#bbc9cf", fontSize: "14px", marginBottom: "20px" }}>
            Hydration Engineered for Action
          </p>
          <div style={{ height: "1px", backgroundColor: "#3c494e", marginBottom: "20px" }} />
          <p style={{ color: "#6c797f", fontSize: "13px" }}>
            © 2024 Hydro Bold. All rights reserved.
          </p>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .product-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}