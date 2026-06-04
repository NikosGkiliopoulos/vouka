import { useState } from "react";
import AnimSection from "./AnimSection";
import { MENU } from "../data/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" style={{ padding: "112px 0", background: "#f5f0e8" }}>
      <div className="container">

        <AnimSection>
          <div style={{ marginBottom: "56px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Γαστρονομία</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 700,
              color: "#1a1a1a",
              marginBottom: "20px",
            }}>
              Το μενού μας
            </h2>
            <div style={{ width: "48px", height: "2px", background: "#2b6cb0" }} />
          </div>
        </AnimSection>

        <AnimSection delay={0.1}>
          {/* Tabs */}
          <div style={{
            display: "flex",
            borderBottom: "1px solid #e0d8cc",
            marginBottom: "8px",
          }}>
            {MENU.map((cat, i) => (
              <button
                key={cat.category}
                className={`cat-btn ${activeCategory === i ? "active" : ""}`}
                onClick={() => setActiveCategory(i)}
                style={{ paddingLeft: i === 0 ? "0" : undefined }}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Items */}
          <div style={{ maxWidth: "720px" }}>
            {MENU[activeCategory].items.map((item) => (
              <div key={item.name} className="menu-item">
                <div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "18px",
                    fontWeight: 500,
                    color: "#1a1a1a",
                    marginBottom: "5px",
                  }}>
                    {item.name}
                  </div>
                  <div style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: "13px",
                    color: "#999",
                    letterSpacing: "0.2px",
                  }}>
                    {item.desc}
                  </div>
                </div>
                <div style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#2b6cb0",
                  whiteSpace: "nowrap",
                  paddingTop: "3px",
                }}>
                  {item.price}
                </div>
              </div>
            ))}
          </div>

          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontStyle: "italic",
            fontSize: "13px",
            color: "#bbb",
            marginTop: "36px",
          }}>
            * Τα πιάτα ενδέχεται να αλλάζουν ανάλογα με την εποχιακή διαθεσιμότητα.
          </p>
        </AnimSection>

      </div>
    </section>
  );
}