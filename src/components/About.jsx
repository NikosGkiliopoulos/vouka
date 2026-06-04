import AnimSection from "./AnimSection";
import vouka1 from "../assets/vouka1.png";

export default function About() {
  return (
    <section id="about" style={{ padding: "112px 0", background: "#f5f0e8" }}>
      <div className="container">
        <div
          className="two-col"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          {/* Image side */}
          <AnimSection>
            <div style={{ position: "relative" }}>
              {/* Main image block */}
              <div style={{
                aspectRatio: "4/5",
                overflow: "hidden",
              }}>
                <img
                  src={vouka1}
                  alt="Εσωτερικός χώρος Βούκα"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              {/* Accent block */}
              <div style={{
                position: "absolute",
                bottom: "-28px",
                right: "-28px",
                background: "#f5f0e8",
                border: "6px solid #f5f0e8",
                padding: "20px 24px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
                background: "#fff",
              }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#2b6cb0",
                  lineHeight: 1,
                }}>
                  2018
                </div>
                <div style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "2px",
                  color: "#999",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}>
                  Ιδρύθηκε
                </div>
              </div>
            </div>
          </AnimSection>

          {/* Text side */}
          <AnimSection delay={0.15}>
            <div className="section-label" style={{ marginBottom: "20px" }}>Η ιστορία μας</div>

            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 44px)",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#1a1a1a",
              marginBottom: "24px",
            }}>
              Μαγειρική με<br />
              <span style={{ color: "#2b6cb0", fontStyle: "italic" }}>αγάπη και χαρακτήρα</span>
            </h2>

            <div style={{ width: "48px", height: "2px", background: "#2b6cb0", marginBottom: "28px" }} />

            <p style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: "16px",
              lineHeight: 1.85,
              color: "#555",
              marginBottom: "20px",
            }}>
              Η Βούκα ξεκίνησε με μια απλή ιδέα: να φέρουμε στο τραπέζι τη γεύση της Βόρειας Ελλάδας — τη φρεσκάδα της θάλασσας, τα αρώματα των βουνών της Θράκης, τη ζεστασιά της ελληνικής κουζίνας.
            </p>
            <p style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: "16px",
              lineHeight: 1.85,
              color: "#555",
            }}>
              Κάθε πιάτο φτιάχνεται με τοπικά υλικά, σεβασμό στην παράδοση και προσοχή στη λεπτομέρεια. Ένα μέρος για να μείνεις λίγο παραπάνω.
            </p>
          </AnimSection>
        </div>
      </div>
    </section>
  );
}