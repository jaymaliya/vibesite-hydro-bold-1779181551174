"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    setPageReady(true);
  }, []);

  const shippingCost = totalPrice > 500 ? 0 : 99;
  const grandTotal = totalPrice + shippingCost;

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name === "phone" || name === "pin") {
      if (!/^\d*$/.test(value)) return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (form.phone.length !== 10) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pin.trim()) {
      newErrors.pin = "PIN code is required";
    } else if (form.pin.length !== 6) {
      newErrors.pin = "PIN must be exactly 6 digits";
    }
    return newErrors;
  }

  async function handlePlaceOrder() {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: grandTotal }),
      });
      const order = await response.json();
      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Hydro Bold",
        description: "Order Payment",
        order_id: order.id,
        handler: function () {
          clearCart();
          router.push("/");
        },
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#00677e" },
      };
      const Razorpay = (window as any).Razorpay;
      if (Razorpay) {
        const rzp = new Razorpay(options);
        rzp.open();
      } else {
        clearCart();
        router.push("/");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const inputBase = "w-full px-4 py-3 rounded-lg border text-sm font-medium outline-none transition-all duration-200 bg-white";
  const inputNormal = "border-[#bbc9cf] focus:border-[#00677e] focus:ring-2 focus:ring-[#00677e]/20";
  const inputError = "border-[#ba1a1a] focus:border-[#ba1a1a] focus:ring-2 focus:ring-[#ba1a1a]/20";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        * { font-family: 'Inter', sans-serif; }

        .page-enter {
          animation: pageEnter 0.5s ease forwards;
        }
        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .btn-lift {
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,103,126,0.28);
        }
        .btn-lift:active {
          transform: translateY(0);
          box-shadow: none;
        }

        .card-hover {
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .card-hover:hover {
          box-shadow: 0 8px 32px rgba(0,103,126,0.13);
          transform: translateY(-2px);
        }

        .order-item {
          transition: background 0.15s;
        }
        .order-item:hover {
          background: #f3f4f5;
        }
      `}</style>

      <div
        className="page-enter flex flex-col min-h-screen bg-[#f8f9fa] text-[#191c1d]"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* Header */}
        <header className="w-full h-20 bg-white/80 backdrop-blur-md shadow-sm border-b border-[#bbc9cf]/30 flex justify-between items-center px-6 sticky top-0 z-50">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-3 group"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #00d4ff 0%, #00677e 100%)",
              }}
            >
              <span style={{ color: "#fff", fontSize: "20px", fontWeight: 800, letterSpacing: "-1px" }}>HB</span>
            </div>
            <span
              style={{
                fontWeight: 800,
                fontSize: "20px",
                color: "#00677e",
                letterSpacing: "-0.02em",
              }}
            >
              Hydro Bold
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined"
              style={{ color: "#00677e", fontSize: "22px" }}
            >
              lock
            </span>
            <span style={{ color: "#3c494e", fontSize: "14px", fontWeight: 500 }}>
              Secure Checkout
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
          {/* Page Title */}
          <div className="mb-8">
            <h1
              style={{
                fontWeight: 700,
                fontSize: "32px",
                lineHeight: 1.2,
                color: "#191c1d",
                letterSpacing: "-0.01em",
              }}
            >
              Checkout
            </h1>
            <p style={{ color: "#3c494e", fontSize: "16px", marginTop: "4px" }}>
              Complete your order below
            </p>
          </div>

          {items.length === 0 ? (
            /* Empty Cart State */
            <div className="flex flex-col items-center justify-center py-24 gap-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{ background: "#e1e3e4" }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: "48px", color: "#6c797f" }}
                >
                  shopping_cart
                </span>
              </div>
              <h2
                style={{
                  fontWeight: 700,
                  fontSize: "24px",
                  color: "#191c1d",
                }}
              >
                Your cart is empty
              </h2>
              <p style={{ color: "#3c494e", fontSize: "16px" }}>
                Add some products before checking out.
              </p>
              <button
                onClick={() => router.push("/shop")}
                className="btn-lift"
                style={{
                  background: "linear-gradient(135deg, #00677e 0%, #00d4ff 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "16px",
                  padding: "14px 36px",
                  borderRadius: "9999px",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.03em",
                }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8">
              {/* LEFT: Shipping Form */}
              <div
                className="card-hover bg-white rounded-xl shadow-sm border border-[#bbc9cf]/30 p-6 sm:p-8"
              >
                <h2
                  style={{
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#191c1d",
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ color: "#00677e", fontSize: "22px" }}
                  >
                    local_shipping
                  </span>
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`${inputBase} ${errors.fullName ? inputError : inputNormal}`}
                    />
                    {errors.fullName && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
                    />
                    {errors.email && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      Phone (10 digits) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      maxLength={10}
                      className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
                    />
                    {errors.phone && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="123, Main Street, Apt 4B"
                      className={`${inputBase} ${errors.address ? inputError : inputNormal}`}
                    />
                    {errors.address && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* City */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Mumbai"
                      className={`${inputBase} ${errors.city ? inputError : inputNormal}`}
                    />
                    {errors.city && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* State */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      placeholder="Maharashtra"
                      className={`${inputBase} ${errors.state ? inputError : inputNormal}`}
                    />
                    {errors.state && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.state}
                      </p>
                    )}
                  </div>

                  {/* PIN Code */}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#3c494e",
                        marginBottom: "6px",
                      }}
                    >
                      PIN Code (6 digits) *
                    </label>
                    <input
                      type="text"
                      name="pin"
                      value={form.pin}
                      onChange={handleChange}
                      placeholder="400001"
                      maxLength={6}
                      className={`${inputBase} ${errors.pin ? inputError : inputNormal}`}
                    />
                    {errors.pin && (
                      <p style={{ color: "#ba1a1a", fontSize: "12px", marginTop: "4px" }}>
                        {errors.pin}
                      </p>
                    )}
                  </div>
                </div>

                {/* Payment Security Note */}
                <div
                  className="mt-6 flex items-center gap-3 rounded-lg px-4 py-3"
                  style={{ background: "#f3f4f5", border: "1px solid #bbc9cf" }}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ color: "#00677e", fontSize: "20px" }}
                  >
                    verified_user
                  </span>
                  <p style={{ color: "#3c494e", fontSize: "13px" }}>
                    Your payment is secured with 256-bit SSL encryption via Razorpay.
                  </p>
                </div>
              </div>

              {/* RIGHT: Order Summary */}
              <div className="flex flex-col gap-4">
                <div
                  className="card-hover bg-white rounded-xl shadow-sm border border-[#bbc9cf]/30 p-6"
                >
                  <h2
                    style={{
                      fontWeight: 700,
                      fontSize: "20px",
                      color: "#191c1d",
                      marginBottom: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ color: "#00677e", fontSize: "22px" }}
                    >
                      receipt_long
                    </span>
                    Order Summary
                  </h2>

                  {/* Items */}
                  <div className="flex flex-col gap-1 mb-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="order-item flex items-center gap-3 rounded-lg px-2 py-3"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: "56px",
                              height: "56px",
                              objectFit: "cover",
                              borderRadius: "10px",
                              border: "1px solid #e1e3e4",
                              flexShrink: 0,
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: "56px",
                              height: "56px",
                              borderRadius: "10px",
                              background: "linear-gradient(135deg, #b4ebff 0%, #00d4ff 100%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              border: "1px solid #bbc9cf",
                            }}
                          >
                            <span
                              className="material-symbols-outlined"
                              style={{ color: "#00677e", fontSize: "24px" }}
                            >
                              water_drop
                            </span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p
                            style={{
                              fontWeight: 600,
                              fontSize: "14px",
                              color: "#191c1d",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {item.name}
                          </p>
                          {(item.color || item.size) && (
                            <p style={{ fontSize: "12px", color: "#6c797f", marginTop: "2px" }}>
                              {item.color && <span>{item.color}</span>}
                              {item.color && item.size && <span> · </span>}
                              {item.size && <span>{item.size}</span>}
                            </p>
                          )}
                          <p style={{ fontSize: "12px", color: "#3c494e", marginTop: "2px" }}>
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p
                          style={{
                            fontWeight: 700,
                            fontSize: "15px",
                            color: "#00677e",
                            flexShrink: 0,
                          }}
                        >
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div style={{ borderTop: "1px solid #e1e3e4", marginBottom: "16px" }} />

                  {/* Price Breakdown */}
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center">
                      <span style={{ fontSize: "14px", color: "#3c494e" }}>
                        Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                      </span>
                      <span style={{ fontWeight: 600, fontSize: "15px", color: "#191c1d" }}>
                        ₹{totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span style={{ fontSize: "14px", color: "#3c494e" }}>Shipping</span>
                      {shippingCost === 0 ? (
                        <span
                          style={{
                            fontWeight: 700,
                            fontSize: "14px",
                            color: "#00677e",
                            background: "#b4ebff",
                            borderRadius: "9999px",
                            padding: "2px 10px",
                          }}
                        >
                          FREE
                        </span>
                      ) : (
                        <span style={{ fontWeight: 600, fontSize: "15px", color: "#191c1d" }}>
                          ₹{shippingCost.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {shippingCost > 0 && (
                      <p style={{ fontSize: "12px", color: "#6c797f", marginTop: "-8px" }}>
                        Add ₹{(500 - totalPrice).toFixed(2)} more for FREE shipping
                      </p>
                    )}

                    {/* Total Divider */}
                    <div style={{ borderTop: "1px solid #e1e3e4" }} />

                    <div className="flex justify-between items-center">
                      <span style={{ fontWeight: 700, fontSize: "16px", color: "#191c1d" }}>
                        Total
                      </span>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: "22px",
                          color: "#00677e",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        ₹{grandTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="btn-lift w-full flex items-center justify-center gap-3"
                  style={{
                    background: loading
                      ? "#6c797f"
                      : "linear-gradient(135deg, #00677e 0%, #00d4ff 100%)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "17px",
                    padding: "18px 32px",
                    borderRadius: "9999px",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    letterSpacing: "0.03em",
                    boxShadow: loading ? "none" : "0 4px 20px rgba(0,103,126,0.25)",
                    transition: "all 0.18s ease",
                  }}
                >
                  {loading ? (
                    <>
                      <svg
                        style={{ animation: "spin 1s linear infinite", width: 22, height: 22 }}
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="rgba(255,255,255,0.4)"
                          strokeWidth="3"
                        />
                        <path
                          d="M12 2a10 10 0 0 1 10 10"
                          stroke="#fff"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: "22px" }}
                      >
                        payments
                      </span>
                      Place Order · Pay ₹{grandTotal.toFixed(2)}
                    </>
                  )}
                </button>

                {/* Trust Badges */}
                <div
                  className="rounded-xl border border-[#bbc9cf]/30 bg-white p-4"
                  style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                >
                  {[
                    { icon: "verified", text: "100% Authentic Products" },
                    { icon: "cached", text: "Easy 7-day Returns" },
                    { icon: "support_agent", text: "24/7 Customer Support" },
                  ].map((badge) => (
                    <div key={badge.icon} className="flex items-center gap-3">
                      <span
                        className="material-symbols-outlined"
                        style={{ color: "#00677e", fontSize: "20px", flexShrink: 0 }}
                      >
                        {badge.icon}
                      </span>
                      <span style={{ fontSize: "13px", color: "#3c494e", fontWeight: 500 }}>
                        {badge.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Back to Shop */}
                <button
                  onClick={() => router.push("/shop")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#00677e",
                    fontWeight: 600,
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "8px",
                    borderRadius: "8px",
                    transition: "background 0.15s",
                  }}
                  onMouseOver={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background = "#f3f4f5")
                  }
                  onMouseOut={(e) =>
                    ((e.currentTarget as HTMLButtonElement).style.background = "none")
                  }
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "18px" }}
                  >
                    arrow_back
                  </span>
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer
          className="w-full border-t border-[#bbc9cf]/30 mt-auto py-6 px-6"
          style={{ background: "#fff" }}
        >
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00d4ff 0%, #00677e 100%)",
                }}
              >
                <span style={{ color: "#fff", fontSize: "12px", fontWeight: 800 }}>HB</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: "15px", color: "#00677e" }}>
                Hydro Bold
              </span>
            </div>
            <p style={{ fontSize: "13px", color: "#6c797f" }}>
              © {new Date().getFullYear()} Hydro Bold. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined"
                style={{ fontSize: "18px", color: "#00677e" }}
              >
                lock
              </span>
              <span style={{ fontSize: "13px", color: "#3c494e", fontWeight: 500 }}>
                Secured by Razorpay
              </span>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}