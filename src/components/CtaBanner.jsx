import AnimSection from "./AnimSection";

export default function CtaBanner() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <AnimSection>
      <div style={{
        background: "#1a3a5c",
        padding: "88px 48px",
        textAlign: "center",
      }}>
        <div className="section-label" style={{ color: "#7bb3d8", marginBottom: "20px" }}>
          Κράτηση τραπεζιού
        </div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(28px, 4vw, 44px)",
          fontWeight: 700,
          color: "#fff",
          marginBottom: "16px",
        }}>
          Κάντε την βραδιά σας{" "}
          <span style={{ fontStyle: "italic", color: "#7bb3d8" }}>αξέχαστη</span>
        </h2>
        <p style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "15px",
          color: "rgba(255,255,255,0.55)",
          marginBottom: "40px",
          maxWidth: "480px",
          margin: "0 auto 40px",
        }}>
          Δεχόμαστε κρατήσεις για ομάδες, εταιρικές εκδηλώσεις και ιδιωτικά events.
        </p>
        <button
          className="btn"
          onClick={() => scrollTo("contact")}
          style={{
            background: "#fff",
            color: "#1a3a5c",
            border: "2px solid #fff",
            fontWeight: 600,
          }}
          onMouseEnter={e => { e.target.style.background = "transparent"; e.target.style.color = "#fff"; }}
          onMouseLeave={e => { e.target.style.background = "#fff"; e.target.style.color = "#1a3a5c"; }}
        >
          Επικοινωνήστε μαζί μας
        </button>
      </div>
    </AnimSection>
  );
}