import AnimSection from "./AnimSection";

const STATS = [
  { n: "8+", label: "Χρόνια λειτουργίας" },
  { n: "4.5", label: "Βαθμολογία Google" },
  { n: "130", label: "Θέσεις" },
  { n: "100%", label: "Φρέσκα υλικά" },
];

export default function StatsBar() {
  return (
    <AnimSection>
      <style>{`
        .stats-grid {
          max-width: 1140px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          text-align: center;
        }
        .stat-item {
          padding: 36px 24px;
        }
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .stat-item {
            padding: 28px 16px;
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }
          .stat-item:nth-child(1),
          .stat-item:nth-child(2) {
            border-bottom: 1px solid rgba(255,255,255,0.15);
          }
          .stat-item:nth-child(3),
          .stat-item:nth-child(4) {
            border-bottom: none;
          }
          .stat-item:nth-child(odd) {
            border-right: 1px solid rgba(255,255,255,0.15) !important;
          }
        }
      `}</style>

      <div style={{ background: "#2b6cb0", padding: "0 48px" }}>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div
              key={s.n}
              className="stat-item"
              style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.15)" : "none" }}
            >
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "36px",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1,
                marginBottom: "6px",
              }}>
                {s.n}
              </div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "12px",
                letterSpacing: "1px",
                color: "rgba(255,255,255,0.65)",
                textTransform: "uppercase",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimSection>
  );
}