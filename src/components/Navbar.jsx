import { useState } from "react";
import { useScrollY } from "../hooks/useScrollY";
import { NAV_LINKS } from "../data/menuData";
import logo from "../assets/vouka_logo.png";

const MENU_URL = "https://my-digital-menu-lime.vercel.app/vouka";

function linkToId(link) {
  const map = { "Αρχική": "hero", "Ιστορία": "about", "Επικοινωνία": "contact" };
  return map[link];
}

export default function Navbar({ activeNav, setActiveNav }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollY = useScrollY();
  const scrolled = scrollY > 60;

  const handleLink = (link) => {
    if (link === "Μενού") {
      window.open(MENU_URL, "_blank");
      setMenuOpen(false);
      return;
    }
    setActiveNav(link);
    setMenuOpen(false);
    document.getElementById(linkToId(link))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "8px 48px" : "12px 48px",
        background: "rgba(245, 240, 232, 0.97)",
        backdropFilter: "blur(8px)",
        borderBottom: scrolled ? "1px solid #e0d8cc" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Logo */}
        <img
          src={logo}
          alt="Βούκα λογότυπο"
          style={{ height: "44px", objectFit: "contain", display: "block", cursor: "pointer" }}
          onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })}
        />

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ display: "flex", gap: "44px", alignItems: "center" }}>
          {NAV_LINKS.map(link => (
            <button
              key={link}
              className={`nav-link ${activeNav === link ? "active" : ""}`}
              onClick={() => handleLink(link)}
              {...(link === "Μενού" && {
                style: {
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  background: "#2b6cb0",
                  color: "#fff",
                  border: "none",
                  padding: "8px 20px",
                  cursor: "pointer",
                  transition: "background 0.25s",
                }
              })}
              onMouseEnter={link === "Μενού" ? e => e.target.style.background = "#1a4f8a" : undefined}
              onMouseLeave={link === "Μενού" ? e => e.target.style.background = "#2b6cb0" : undefined}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Phone */}
        <div style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "13px",
          fontWeight: 500,
          color: "#2b6cb0",
          letterSpacing: "0.5px",
        }}>
          251 151 4264
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: "5px", padding: "4px" }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              width: "22px", height: "2px", background: "#2b6cb0", display: "block", transition: "all 0.3s",
              transform: menuOpen
                ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)")
                : "none",
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="mobile-nav" style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "rgba(245, 240, 232, 0.98)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "36px",
        }}>
          {NAV_LINKS.map(link => (
            <button
              key={link}
              className="nav-link"
              style={{ fontSize: "15px" }}
              onClick={() => handleLink(link)}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </>
  );
}