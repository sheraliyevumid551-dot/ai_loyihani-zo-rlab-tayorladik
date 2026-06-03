import { useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const data = {
  name: "Alexander",
  subtitle: "Our AI analyzed Alexander's recent aptitude tests and interests to find the most impactful learning paths for his future.",
  filters: ["All Paths", "Programming", "Creative Arts", "Leadership"],
  featuredCourse: {
    badge: "Advanced Program",
    matchBadge: "98% AI Match",
    title: "AI & Neural Networks for Teens",
    description: "Dive into Python and machine learning basics through interactive game development. Perfect for creative analytical minds.",
    avatars: ["A", "B"],
    enrolled: "120+ students enrolled",
    preEnrollment: 15,
    image: null,
    imageEmoji: "💻",
    imageBg: "linear-gradient(135deg,#1a1a3e 0%,#2d1b69 50%,#7c3aed 100%)",
  },
  sideCard: {
    title: "Modern Digital Design",
    description: "Master the principles of visual, storytelling and UX design using the latest industry tools.",
    match: 69,
    duration: "8 Weeks",
    price: "$129",
    imageEmoji: "💻",
    imageBg: "linear-gradient(135deg,#1e293b,#334155)",
  },
  bottomCourse: {
    match: 89,
    title: "Executive Presence for Teens",
    description: "Developing public speaking, negotiation, and collaborative team management skills.",
    duration: "6 Weeks",
    price: "$199",
    imageBg: "linear-gradient(135deg,#0f172a,#1e3a5f)",
    imageEmoji: "👔",
  },
  partners: [
    { icon: "⬡", name: "TechHub Academy", location: "SILICON VALLEY" },
    { icon: "◈", name: "Canvas Collective", location: "NEW YORK" },
    { icon: "A", name: "Blueprint Labs", location: "LONDON" },
    { icon: "H", name: "Helix Institute", location: "SINGAPORE" },
  ],
  insight: "Our AI identified a strong correlation between Alexander's problem-solving speed in logic puzzles and advanced algorithmic patterns.",
};

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Recommendations({ answers, onBack, onLogout, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All Paths");

  return (
    <div style={s.shell}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button{cursor:pointer;border:none;background:none;font-family:inherit;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .5s ease both;}
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>
          <span style={s.logoStar}>✦</span>
          <span style={s.logoText}>EduPath AI</span>
        </div>
        <span style={{ fontSize: 18 }}>🔔</span>
      </div>

      <div style={s.scroll}>

        {/* Hero */}
        <div className="fu" style={{ animationDelay: "0s" }}>
          <p style={s.sectionTag}>PERSONALIZED RECOMMENDATIONS</p>
          <h2 style={s.heroTitle}>Curated for {data.name}</h2>
          <p style={s.heroDesc}>{data.subtitle}</p>
        </div>

        {/* Filter Tabs */}
        <div className="fu" style={{ ...s.filterRow, animationDelay: "0.06s" }}>
          {data.filters.map((f) => (
            <button
              key={f}
              style={{
                ...s.filterBtn,
                ...(activeFilter === f ? s.filterBtnActive : {}),
              }}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Featured Course Card */}
        <div className="fu" style={{ ...s.featuredCard, animationDelay: "0.1s" }}>
          {/* Image */}
          <div style={{ ...s.featuredImg, background: data.featuredCourse.imageBg }}>
            <span style={{ fontSize: 48, opacity: 0.7 }}>🖥️</span>
            <div style={s.screenGlow} />
          </div>

          {/* Content */}
          <div style={s.featuredContent}>
            <div style={s.featuredBadgeRow}>
              <span style={s.advBadge}>{data.featuredCourse.badge}</span>
              <span style={s.matchBadge}>{data.featuredCourse.matchBadge}</span>
            </div>
            <h3 style={s.featuredTitle}>{data.featuredCourse.title}</h3>
            <p style={s.featuredDesc}>{data.featuredCourse.description}</p>
            <div style={s.enrollRow}>
              <div style={s.avatarGroup}>
                {data.featuredCourse.avatars.map((a, i) => (
                  <div key={i} style={{
                    ...s.av,
                    marginLeft: i > 0 ? -8 : 0,
                    background: i === 0
                      ? "linear-gradient(135deg,#7c3aed,#a855f7)"
                      : "linear-gradient(135deg,#db2777,#f43f5e)",
                  }}>
                    {a}
                  </div>
                ))}
              </div>
              <span style={s.enrollText}>{data.featuredCourse.enrolled}</span>
            </div>
            <div style={s.preEnrollRow}>
              <span style={s.preEnrollLabel}>Pre-enrollment level: {data.featuredCourse.preEnrollment}%</span>
              <button style={s.startBtn}>Start Path</button>
            </div>
          </div>
        </div>

        {/* Two-col: side card + bottom course */}
        <div className="fu" style={{ ...s.twoCol, animationDelay: "0.15s" }}>
          {/* Side card */}
          <div style={s.sideCard}>
            <div style={{ ...s.sideImg, background: data.sideCard.imageBg }}>
              <span style={{ fontSize: 32, opacity: 0.8 }}>💻</span>
              <div style={s.matchPill}>{data.sideCard.match}% Match</div>
            </div>
            <div style={s.sideContent}>
              <h4 style={s.sideTitle}>{data.sideCard.title}</h4>
              <p style={s.sideDesc}>{data.sideCard.description}</p>
              <div style={s.sideFooter}>
                <span style={s.metaItem}>✏️ {data.sideCard.duration}</span>
                <span style={s.priceTag}>{data.sideCard.price}</span>
              </div>
            </div>
          </div>

          {/* Bottom course */}
          <div style={s.bottomCard}>
            <div style={{ ...s.bottomImg, background: data.bottomCourse.imageBg }}>
              <span style={{ fontSize: 32 }}>👥</span>
              <div style={s.matchPillGreen}>{data.bottomCourse.match}% Match</div>
            </div>
            <div style={s.sideContent}>
              <h4 style={s.sideTitle}>{data.bottomCourse.title}</h4>
              <p style={s.sideDesc}>{data.bottomCourse.description}</p>
              <div style={s.sideFooter}>
                <span style={s.metaItem}>📅 {data.bottomCourse.duration}</span>
                <span style={s.priceTag}>{data.bottomCourse.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Education Centers */}
        <div className="fu" style={{ animationDelay: "0.2s" }}>
          <h3 style={s.sectionTitle}>Partner Education Centers</h3>
          <div style={s.partnersGrid}>
            {data.partners.map((p) => (
              <div key={p.name} style={s.partnerItem}>
                <div style={s.partnerIcon}>{p.icon}</div>
                <div>
                  <p style={s.partnerName}>{p.name}</p>
                  <p style={s.partnerLocation}>{p.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why these courses */}
        <div className="fu" style={{ ...s.insightCard, animationDelay: "0.24s" }}>
          <div style={s.insightLeft}>
            <div style={s.insightIconWrap}>
              <span style={{ fontSize: 16 }}>📈</span>
            </div>
            <div>
              <p style={s.insightQ}>Why these courses?</p>
              <p style={s.insightText}>{data.insight}</p>
            </div>
          </div>
          <button
            style={s.reportBtn}
            onClick={() => {
              if (typeof onNavigate === "function") onNavigate("university");
            }}
          >
            View Detailed Report
          </button>
        </div>

      </div>

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        {[
          { icon: "🏠", label: "Home", active: false },
          { icon: "🗺️", label: "Roadmap", active: true },
          { icon: "🤖", label: "AI Chat", active: false },
          { icon: "💡", label: "Insights", active: false },
          { icon: "⚙️", label: "Settings", active: false },
        ].map((item) => (
          <button key={item.label} style={s.navItem}>
            <span style={{ fontSize: 19 }}>{item.icon}</span>
            <span style={{
              ...s.navLabel,
              color: item.active ? "#7c3aed" : "#9b9bab",
              fontWeight: item.active ? 700 : 400,
            }}>
              {item.label}
            </span>
            {item.active && <div style={s.navBar} />}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = {
  shell: {
    fontFamily: "'DM Sans',sans-serif",
    backgroundColor: "#f5f4f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    maxWidth: 520,
    margin: "0 auto",
  },
  header: {
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "13px 20px",
    borderBottom: "1px solid #ececf1",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: { display: "flex", alignItems: "center", gap: 8 },
  logoStar: { fontSize: 16, color: "#7c3aed" },
  logoText: { fontSize: 15, fontWeight: 700, color: "#1a1a2e", letterSpacing: "-0.2px" },

  scroll: {
    flex: 1,
    padding: "18px 16px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    overflowY: "auto",
  },

  sectionTag: { fontSize: 9.5, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 },
  heroTitle: { fontSize: 20, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.4px", marginBottom: 6 },
  heroDesc: { fontSize: 12.5, color: "#6b7280", lineHeight: 1.65 },

  filterRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  filterBtn: {
    fontSize: 12.5, fontWeight: 600, color: "#6b7280",
    backgroundColor: "#fff", borderRadius: 99,
    padding: "7px 14px", border: "1.5px solid #e5e7eb",
    transition: "all .18s",
  },
  filterBtnActive: {
    backgroundColor: "#7c3aed", color: "#fff",
    border: "1.5px solid #7c3aed",
    boxShadow: "0 2px 10px rgba(124,58,237,0.28)",
  },

  // Featured
  featuredCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    boxShadow: "0 2px 14px rgba(0,0,0,0.08)",
  },
  featuredImg: {
    height: 140,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  screenGlow: {
    position: "absolute",
    bottom: 0, left: "50%",
    transform: "translateX(-50%)",
    width: 120, height: 40,
    background: "radial-gradient(ellipse,rgba(124,58,237,0.6),transparent 70%)",
  },
  featuredContent: { padding: "14px 16px 16px" },
  featuredBadgeRow: { display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" },
  advBadge: {
    fontSize: 10, fontWeight: 700, color: "#6d28d9",
    backgroundColor: "#f3eeff", padding: "2px 8px", borderRadius: 99,
    border: "1px solid #e9d5ff",
  },
  matchBadge: {
    fontSize: 10, fontWeight: 700, color: "#fff",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    padding: "2px 9px", borderRadius: 99,
  },
  featuredTitle: { fontSize: 17, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.3px", marginBottom: 7 },
  featuredDesc: { fontSize: 12, color: "#6b7280", lineHeight: 1.6, marginBottom: 12 },
  enrollRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14 },
  avatarGroup: { display: "flex" },
  av: {
    width: 24, height: 24, borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: 9, fontWeight: 700,
    border: "2px solid #fff",
  },
  enrollText: { fontSize: 11.5, color: "#9b9bab", fontWeight: 500 },
  preEnrollRow: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  preEnrollLabel: { fontSize: 11.5, color: "#9b9bab" },
  startBtn: {
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    color: "#fff", fontWeight: 700, fontSize: 13,
    borderRadius: 99, padding: "8px 20px",
    boxShadow: "0 3px 12px rgba(124,58,237,0.3)",
  },

  // Two col
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  sideCard: { backgroundColor: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" },
  bottomCard: { backgroundColor: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" },
  sideImg: {
    height: 100,
    display: "flex", alignItems: "center", justifyContent: "center",
    position: "relative",
  },
  bottomImg: {
    height: 100,
    display: "flex", alignItems: "center", justifyContent: "center",
    position: "relative",
  },
  matchPill: {
    position: "absolute", bottom: 8, left: 8,
    fontSize: 9.5, fontWeight: 700, color: "#fff",
    background: "rgba(124,58,237,0.85)", padding: "2px 8px", borderRadius: 99,
  },
  matchPillGreen: {
    position: "absolute", bottom: 8, left: 8,
    fontSize: 9.5, fontWeight: 700, color: "#fff",
    background: "rgba(5,150,105,0.85)", padding: "2px 8px", borderRadius: 99,
  },
  sideContent: { padding: "10px 12px 12px" },
  sideTitle: { fontSize: 13.5, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.2px", marginBottom: 5 },
  sideDesc: { fontSize: 11, color: "#6b7280", lineHeight: 1.55, marginBottom: 10 },
  sideFooter: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  metaItem: { fontSize: 11, color: "#9b9bab", fontWeight: 500 },
  priceTag: { fontSize: 13, fontWeight: 800, color: "#1a1a2e" },

  // Partners
  sectionTitle: { fontSize: 17, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.3px", marginBottom: 12 },
  partnersGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  partnerItem: {
    backgroundColor: "#fff", borderRadius: 14,
    padding: "12px 14px",
    display: "flex", alignItems: "center", gap: 10,
    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
  },
  partnerIcon: {
    width: 32, height: 32, borderRadius: 8,
    background: "linear-gradient(135deg,#f3eeff,#e9d5ff)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 15, fontWeight: 800, color: "#7c3aed", flexShrink: 0,
  },
  partnerName: { fontSize: 12, fontWeight: 700, color: "#1a1a2e" },
  partnerLocation: { fontSize: 9.5, fontWeight: 600, color: "#9b9bab", letterSpacing: "0.08em" },

  // Insight
  insightCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    gap: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    flexWrap: "wrap",
  },
  insightLeft: { display: "flex", alignItems: "flex-start", gap: 10, flex: 1, minWidth: 200 },
  insightIconWrap: {
    width: 34, height: 34, borderRadius: 10,
    background: "linear-gradient(135deg,#f3eeff,#e9d5ff)",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
  },
  insightQ: { fontSize: 12.5, fontWeight: 700, color: "#1a1a2e", marginBottom: 3 },
  insightText: { fontSize: 11.5, color: "#6b7280", lineHeight: 1.55 },
  reportBtn: {
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    color: "#fff", fontWeight: 700, fontSize: 12,
    borderRadius: 99, padding: "9px 16px",
    whiteSpace: "nowrap",
    boxShadow: "0 3px 12px rgba(124,58,237,0.28)",
  },

  // Nav
  bottomNav: {
    backgroundColor: "#fff",
    borderTop: "1px solid #ececf1",
    display: "flex", justifyContent: "space-around",
    padding: "8px 0 12px",
  },
  navItem: {
    display: "flex", flexDirection: "column", alignItems: "center",
    gap: 3, padding: "4px 10px", position: "relative",
  },
  navLabel: { fontSize: 10, letterSpacing: "0.01em" },
  navBar: {
    position: "absolute", top: -8,
    width: 24, height: 3, borderRadius: "0 0 4px 4px",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
  },
};