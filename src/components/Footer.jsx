import logo from "../assets/vouka_logo.png";
import { NAV_LINKS } from "../data/menuData";

const MENU_URL = "https://my-digital-menu-lime.vercel.app/vouka";

function handleNavClick(link) {
  if (link === "Μενού") {
    window.open(MENU_URL, "_blank");
    return;
  }
  const map = { "Αρχική": "hero", "Ιστορία": "about", "Επικοινωνία": "contact" };
  document.getElementById(map[link])?.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer style={{ background: "#1a3a5c", color: "#fff" }}>
      <style>{`
        .footer-grid {
          max-width: 1140px;
          margin: 0 auto;
          padding: 72px 48px 48px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 64px;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding: 20px 48px;
          max-width: 1140px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 48px 28px 36px;
          }
          .footer-bottom {
            padding: 20px 28px;
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
          }
        }
      `}</style>

      <div className="footer-grid">

        {/* Col 1 — Logo & tagline */}
        <div>
          <img
            src={logo}
            alt="Βούκα λογότυπο"
            style={{ height: "64px", objectFit: "contain", marginBottom: "20px", display: "block" }}
          />
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: "14px",
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "260px",
          }}>
            Αστικό μεζεδοπωλείο στην καρδιά της Καβάλας. Φρέσκα υλικά, ελληνικές γεύσεις, ζεστή ατμόσφαιρα.
          </p>
        </div>

        {/* Col 2 — Nav links */}
        <div>
          <div style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            marginBottom: "24px",
          }}>
            Πλοήγηση
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {NAV_LINKS.map(link => (
              <button
                key={link}
                onClick={() => handleNavClick(link)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.65)",
                  textAlign: "left",
                  padding: 0,
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Col 3 — Contact & socials */}
        <div>
          <div style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            marginBottom: "24px",
          }}>
            Επικοινωνία
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
            {[
              { label: "Τηλέφωνο", val: "251 151 4264", href: "tel:2511514264" },
              { label: "Email", val: "wri23@yahoo.gr", href: "mailto:wri23@yahoo.gr" },
            ].map(c => (
              <div key={c.label}>
                <div style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  marginBottom: "3px",
                }}>
                  {c.label}
                </div>
                <a
                  href={c.href}
                  style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => e.target.style.color = "#fff"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                >
                  {c.val}
                </a>
              </div>
            ))}
          </div>

          <div style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: "10px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            marginBottom: "12px",
          }}>
            Ακολουθήστε μας
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              { name: "Instagram", href: "https://www.instagram.com/bouka.kavala/" },
              { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100076021510479" },
            ].map(s => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.65)",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "8px 16px",
                  letterSpacing: "1px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.target.style.color = "#fff"; e.target.style.borderColor = "rgba(255,255,255,0.6)"; }}
                onMouseLeave={e => { e.target.style.color = "rgba(255,255,255,0.65)"; e.target.style.borderColor = "rgba(255,255,255,0.2)"; }}
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "12px",
          color: "rgba(255,255,255,0.3)",
        }}>
          © 2026 Βούκα Γαστροταβέρνα · Καβάλα
        </div>
        <div style={{
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: "12px",
          color: "rgba(255,255,255,0.2)",
        }}>
          Εθνικής Αντιστάσεως 16, Καβάλα 654 01
        </div>
      </div>

    </footer>
  );
}