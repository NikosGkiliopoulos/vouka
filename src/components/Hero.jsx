import voukaImg from "../assets/vouka.png";

const MENU_URL = "https://my-digital-menu-lime.vercel.app/vouka";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{`
        .hero-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
        }
        .hero-left {
          background: #1a3a5c;
          padding: 48px 56px 56px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 100vh;
        }
        .hero-right {
          overflow: hidden;
          min-height: 100vh;
        }
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 5.5vw, 96px);
          font-weight: 700;
          line-height: 1.05;
          color: #ffffff;
          margin-bottom: 48px;
          letter-spacing: -1px;
        }
        @media (max-width: 768px) {
          .hero-section {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .hero-left {
            min-height: auto;
            padding: 100px 28px 48px;
          }
          .hero-right {
            display: block;
            min-height: 280px;
            height: 280px;
          }
          .hero-title {
            font-size: 52px;
          }
          .hero-top-info {
            flex-direction: column;
            gap: 12px !important;
          }
        }
      `}</style>

      <section id="hero" className="hero-section">

        {/* Left — dark panel */}
        <div className="hero-left">

          <div className="hero-top-info" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "24px" }}>
            <div />
          </div>

          {/* Headline + buttons */}
          <div>
            <h1 className="hero-title anim-fade-up" style={{ opacity: 0, animationDelay: "0.15s", animationFillMode: "forwards" }}>
              Αυθεντικές<br />
              γεύσεις στην<br />
              καρδιά της<br />
              Καβάλας
            </h1>

            <div className="anim-fade-up" style={{ display: "flex", gap: "14px", flexWrap: "wrap", opacity: 0, animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <button
                className="btn"
                onClick={() => scrollTo("contact")}
                style={{ background: "#f0e8c8", color: "#1a3a5c", border: "2px solid #f0e8c8", fontWeight: 700 }}
                onMouseEnter={e => { e.target.style.background = "transparent"; e.target.style.color = "#f0e8c8"; }}
                onMouseLeave={e => { e.target.style.background = "#f0e8c8"; e.target.style.color = "#1a3a5c"; }}
              >
                Κράτηση
              </button>
              <button
                className="btn"
                onClick={() => window.open(MENU_URL, "_blank")}
                style={{ background: "transparent", color: "rgba(255,255,255,0.75)", border: "2px solid rgba(255,255,255,0.3)", fontWeight: 600 }}
                onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.8)"; e.target.style.color = "#fff"; }}
                onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.3)"; e.target.style.color = "rgba(255,255,255,0.75)"; }}
              >
                Μενού
              </button>
            </div>
          </div>

          <div />
        </div>

        {/* Right — photo */}
        <div className="hero-right">
          <img
            src={voukaImg}
            alt="Βούκα Γαστροταβέρνα Καβάλα"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
          />
        </div>

      </section>
    </>
  );
}