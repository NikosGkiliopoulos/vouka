import AnimSection from "./AnimSection";
import imgPsaria  from "../assets/vouka_psaria.png";
import imgIlika   from "../assets/vouka_ilika.png";
import imgKrasia  from "../assets/vouka_krasia.jpg";
import imgKamares from "../assets/vouka_kamares.png";

const FEATURES = [
  {
    title: "Φρέσκα ψάρια",
    desc: "Απευθείας από ψαράδες του Θρακικού Πόντου κάθε πρωί.",
    img: imgPsaria,
  },
  {
    title: "Τοπικά υλικά",
    desc: "Λαχανικά, βότανα και τυριά από τη Μακεδονία και Θράκη.",
    img: imgIlika,
  },
  {
    title: "Ελληνικοί οίνοι",
    desc: "Επιλεγμένη λίστα κρασιών από βόρεια Ελλάδα και νησιά.",
    img: imgKrasia,
  },
  {
    title: "Ιστορικό κέντρο",
    desc: "Στην καρδιά της Καβάλας, σε απόσταση βήματος από τα μνημεία.",
    img: imgKamares,
  },
];

export default function Features() {
  return (
    <section style={{ background: "#fff", padding: "80px 0" }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "2px",
          background: "#e8e0d0",
        }}>
          {FEATURES.map((f, i) => (
            <AnimSection key={f.title} delay={i * 0.08}>
              <div className="feature-card" style={{ height: "100%", padding: "0", overflow: "hidden" }}>
                {/* Image */}
                <div style={{ width: "100%", aspectRatio: "3/2", overflow: "hidden" }}>
                  <img
                    src={f.img}
                    alt={f.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
                    onMouseLeave={e => e.target.style.transform = "scale(1)"}
                  />
                </div>

                {/* Text */}
                <div style={{ padding: "28px 32px 32px" }}>
                  <div style={{
                    width: "32px", height: "2px",
                    background: "#2b6cb0",
                    marginBottom: "16px",
                  }} />
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "19px",
                    fontWeight: 700,
                    color: "#1a1a1a",
                    marginBottom: "10px",
                  }}>
                    {f.title}
                  </h3>
                  <p style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: "#777",
                  }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}