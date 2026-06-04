import AnimSection from "./AnimSection";

const CONTACT_INFO = [
  { label: "Διεύθυνση", val: "Εθνικής Αντιστάσεως 16\nΚαβάλα 654 01" },
  { label: "Τηλέφωνο", val: "251 151 4264" },
  { label: "Ώρες λειτουργίας", val: "Τρίτη – Κυριακή: 12:00 – 00:00\nΔευτέρα: Κλειστά" },
  { label: "Email", val: "wri23@yahoo.gr" },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Ευχαριστούμε! Θα επικοινωνήσουμε μαζί σας σύντομα.");
    e.target.reset();
  };

  return (
    <section id="contact" style={{ padding: "112px 0", background: "#fff" }}>
      <div className="container">
        <div
          className="two-col"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          {/* Left — Info */}
          <AnimSection>
            <div className="section-label" style={{ marginBottom: "20px" }}>Επικοινωνία</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 44px)",
              fontWeight: 700,
              color: "#1a1a1a",
              marginBottom: "16px",
            }}>
              Ελάτε να σας<br />
              <span style={{ color: "#2b6cb0", fontStyle: "italic" }}>φιλοξενήσουμε</span>
            </h2>
            <div style={{ width: "48px", height: "2px", background: "#2b6cb0", marginBottom: "40px" }} />

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {CONTACT_INFO.map(c => (
                <div key={c.label}>
                  <div style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "#2b6cb0",
                    marginBottom: "6px",
                  }}>
                    {c.label}
                  </div>
                  <div style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: "15px",
                    color: "#444",
                    lineHeight: 1.7,
                    whiteSpace: "pre-line",
                  }}>
                    {c.val}
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>

          {/* Right — Form + Map */}
          <AnimSection delay={0.15}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <form onSubmit={handleSubmit} style={{ display: "contents" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <input className="contact-input" placeholder="Ονοματεπώνυμο" required />
                  <input className="contact-input" placeholder="Τηλέφωνο" />
                </div>
                <input className="contact-input" type="email" placeholder="Email" required />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <input className="contact-input" type="date" />
                  <input className="contact-input" type="number" placeholder="Αριθμός ατόμων" min="1" />
                </div>
                <textarea
                  className="contact-input"
                  placeholder="Μήνυμα ή ειδικές απαιτήσεις"
                  rows="4"
                  style={{ resize: "vertical" }}
                />
                <div>
                  <button type="submit" className="submit-btn">
                    Αποστολή κράτησης
                  </button>
                </div>
              </form>

              {/* Map — same width as form */}
              <iframe
                title="Βούκα Γαστροταβέρνα - Χάρτης"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.4040388489398!2d24.40403052725176!3d40.93520137369161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14aebb9c49600b6b%3A0xc5f9ffac615219af!2sVouka!5e0!3m2!1sen!2sgr!4v1779745843484!5m2!1sen!2sgr"
                width="100%"
                height="260"
                style={{ border: 0, display: "block", filter: "grayscale(15%)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimSection>

        </div>
      </div>
    </section>
  );
}