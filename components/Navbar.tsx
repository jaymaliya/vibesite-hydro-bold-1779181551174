"use client"

import React, { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "./CartContext"

export default function Navbar() {
  const router = useRouter()
  const { totalItems } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [badgePop, setBadgePop] = useState(false)
  const prevTotalRef = useRef(totalItems)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePop(true)
      const t = setTimeout(() => setBadgePop(false), 350)
      prevTotalRef.current = totalItems
      return () => clearTimeout(t)
    }
  }, [totalItems])

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ]

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(255,255,255,0.82)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(187,201,207,0.35)",
          transition: "box-shadow 0.3s ease",
          boxShadow: scrolled
            ? "0 2px 16px 0 rgba(0,103,126,0.10), 0 1px 4px 0 rgba(0,0,0,0.06)"
            : "0 1px 3px 0 rgba(0,0,0,0.04)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <nav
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
          {/* Brand Logo */}
          <button
            onClick={() => router.push("/")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textDecoration: "none",
            }}
            aria-label="Hydro Bold Home"
          >
            {/* Logo mark */}
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "8px",
                background: "linear-gradient(135deg, #00677e 0%, #00696f 60%, #00d4ff 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "transform 0.3s ease",
                boxShadow: "0 2px 8px rgba(0,103,126,0.25)",
              }}
              className="logo-mark"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path
                  d="M11 2C11 2 5 8.5 5 13a6 6 0 0012 0c0-4.5-6-11-6-11z"
                  fill="white"
                  opacity="0.95"
                />
                <path
                  d="M11 8C11 8 8 11.5 8 13.5a3 3 0 006 0C14 11.5 11 8 11 8z"
                  fill="rgba(0,212,255,0.7)"
                />
              </svg>
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#00677e",
                lineHeight: 1,
              }}
            >
              Hydro{" "}
              <span style={{ color: "#435b9f" }}>Bold</span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            className="desktop-nav"
          >
            {navLinks.map(link => (
              <button
                key={link.path}
                onClick={() => router.push(link.path)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#3c494e",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  transition: "color 0.2s ease, background 0.2s ease",
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.color = "#00677e"
                  el.style.background = "rgba(0,103,126,0.07)"
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.color = "#3c494e"
                  el.style.background = "none"
                }}
              >
                {link.label}
              </button>
            ))}

            {/* Shop CTA Button */}
            <button
              onClick={() => router.push("/shop")}
              style={{
                marginLeft: "8px",
                background: "linear-gradient(135deg, #00677e, #00696f)",
                color: "#ffffff",
                border: "none",
                borderRadius: "999px",
                padding: "10px 22px",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.03em",
                fontFamily: "'Inter', sans-serif",
                transition: "opacity 0.2s ease, transform 0.2s ease",
                boxShadow: "0 2px 8px rgba(0,103,126,0.25)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.opacity = "0.88"
                e.currentTarget.style.transform = "translateY(-1px)"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.opacity = "1"
                e.currentTarget.style.transform = "translateY(0)"
              }}
            >
              Shop Now
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => router.push("/checkout")}
              style={{
                marginLeft: "8px",
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
                padding: "8px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s ease",
                color: "#3c494e",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(0,103,126,0.08)"
                e.currentTarget.style.color = "#00677e"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "none"
                e.currentTarget.style.color = "#3c494e"
              }}
              aria-label={`Cart, ${totalItems} items`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    background: "#ba1a1a",
                    color: "#ffffff",
                    fontSize: "10px",
                    fontWeight: 700,
                    borderRadius: "999px",
                    minWidth: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 4px",
                    lineHeight: 1,
                    transform: badgePop ? "scale(1.35)" : "scale(1)",
                    transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    boxShadow: "0 1px 4px rgba(186,26,26,0.4)",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "4px" }}
            className="mobile-controls"
          >
            {/* Mobile Cart */}
            <button
              onClick={() => router.push("/checkout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
                padding: "8px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#3c494e",
              }}
              aria-label={`Cart, ${totalItems} items`}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    background: "#ba1a1a",
                    color: "#ffffff",
                    fontSize: "10px",
                    fontWeight: 700,
                    borderRadius: "999px",
                    minWidth: "17px",
                    height: "17px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 3px",
                    lineHeight: 1,
                    transform: badgePop ? "scale(1.3)" : "scale(1)",
                    transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen(prev => !prev)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(0,103,126,0.08)"
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "none"
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#191c1d",
                  borderRadius: "2px",
                  transition: "transform 0.3s ease, opacity 0.3s ease",
                  transform: mobileOpen
                    ? "translateY(7px) rotate(45deg)"
                    : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#191c1d",
                  borderRadius: "2px",
                  transition: "opacity 0.3s ease",
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  background: "#191c1d",
                  borderRadius: "2px",
                  transition: "transform 0.3s ease, opacity 0.3s ease",
                  transform: mobileOpen
                    ? "translateY(-7px) rotate(-45deg)"
                    : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          style={{
            overflow: "hidden",
            maxHeight: mobileOpen ? "400px" : "0px",
            transition: "max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            backgroundColor: "rgba(255,255,255,0.97)",
            borderTop: mobileOpen ? "1px solid rgba(187,201,207,0.35)" : "none",
          }}
          aria-hidden={!mobileOpen}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "16px 24px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {navLinks.map(link => (
              <button
                key={link.path}
                onClick={() => {
                  router.push(link.path)
                  setMobileOpen(false)
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#3c494e",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  textAlign: "left",
                  transition: "color 0.2s ease, background 0.2s ease",
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.01em",
                  width: "100%",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#00677e"
                  e.currentTarget.style.background = "rgba(0,103,126,0.07)"
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "#3c494e"
                  e.currentTarget.style.background = "none"
                }}
              >
                {link.label}
              </button>
            ))}
            <div
              style={{
                height: "1px",
                background: "rgba(187,201,207,0.5)",
                margin: "8px 0",
              }}
            />
            <button
              onClick={() => {
                router.push("/checkout")
                setMobileOpen(false)
              }}
              style={{
                background: "linear-gradient(135deg, #00677e, #00696f)",
                color: "#ffffff",
                border: "none",
                borderRadius: "999px",
                padding: "13px 24px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.03em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "opacity 0.2s ease",
                boxShadow: "0 2px 8px rgba(0,103,126,0.25)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              View Cart
              {totalItems > 0 && (
                <span
                  style={{
                    background: "rgba(255,255,255,0.25)",
                    borderRadius: "999px",
                    padding: "1px 8px",
                    fontSize: "13px",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive CSS */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-controls { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-controls { display: flex !important; }
        }
        .logo-mark:hover {
          transform: scale(1.07) !important;
        }
      `}</style>
    </>
  )
}