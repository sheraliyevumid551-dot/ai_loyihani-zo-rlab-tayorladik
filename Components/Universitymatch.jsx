import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const data = {
  tag: "AI MATCHING ANALYSIS",
  title: "Top University Recommendations",
  subtitle:
    "Based on your academic profile, extracurricular strengths, and career aspirations, our AI has identified these institutions as your highest probability matches for success.",

  featured: {
    name: "Massachusetts Institute of Technology",
    location: "Cambridge, USA",
    match: 93,
    tags: ["Computer Science", "Robotics", "Entrepreneurship"],
    imageBg: "linear-gradient(135deg,#1a2744 0%,#2d4a8a 60%,#7c3aed 100%)",
    imageEmoji: "🏛️",
  },

  sideCard: {
    name: "Stanford University",
    match: 94,
    description: "Best for Tech Leadership and Innovation Management in Silicon Valley.",
    deadline: "Jan 5",
  },

  comparison: [
    { name: "MIT", tuition: "$59,750", country: "🇺🇸", countryName: "USA", scholarship: 82, scholarshipLabel: "High", action: "+" },
    { name: "ETH Zurich", tuition: "$1,500", country: "🇨🇭", countryName: "Switzerland", scholarship: 55, scholarshipLabel: "Moderate", action: "+" },
    { name: "Oxford", tuition: "$28,000", country: "🇬🇧", countryName: "UK", scholarship: 90, scholarshipLabel: "Very High", action: "+" },
  ],

  scholarship: {
    title: "Scholarship Opportunity",
    description: 'You qualify for the Global Innovators Grant ($25k/yr) at 4 of your recommended universities based on your research in AI ethics.',
    cta: "VIEW REQUIREMENTS →",
  },

  visa: {
    title: "Visa Probability",
    description: "Your target countries (USA, Switzerland, UK) currently show a 92% approval rate for high-skilled tech student profiles like yours.",
    cta: "CHECK DOCUMENTS →",
  },

  cta: {
    eyebrow: "✦ Ready to start?",
    title: "Let the AI draft your personal statement.",
    subtitle: "Our specialized language model analyzes your specific background and the university's core values to help you craft a compelling, authentic application in minutes.",
    primary: "Start Draft with AI ✦",
    secondary: "Talk to an Advisor",
  },
};

// ─── Animated bar ─────────────────────────────────────────────────────────────
function ScholarshipBar({ pct, label }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 500); return () => clearTimeout(t); }, [pct]);
  const color = label === "Very High" ? "#7c3aed" : label === "High" ? "#a855f7" : "#c4b5fd";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
      <div style={{ flex: 1, height: 5, borderRadius: 99, backgroundColor: "#ede9f8", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${w}%`, borderRadius: 99, backgroundColor: color, transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
      <span style={{ fontSize: 10.5, fontWeight: 700, color, minWidth: 54, textAlign: "right" }}>{label}</span>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function UniversityMatch({ answers, onBack, onLogout, onNavigate }) {
    const [exiting, setExiting] = useState(false);
    return (
      <div style={{
        ...s.shell,
        transform: exiting ? 'translateY(-8px) scale(0.995)' : 'none',
        opacity: exiting ? 0.68 : 1,
        transition: 'transform 420ms cubic-bezier(.2,.9,.2,1), opacity 420ms ease',
      }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button{cursor:pointer;border:none;background:none;font-family:inherit;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .5s ease both;}
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}><span style={s.logoStar}>✦</span><span style={s.logoText}>EduPath AI</span></div>
        <div style={s.headerRight}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <div style={s.avatar}>A</div>
        </div>
      </div>

      <div style={s.scroll}>

        {/* Hero */}
        <div className="fu" style={{ animationDelay: "0s" }}>
          <div style={s.analysisTag}><span style={{ color: "#7c3aed" }}>✦</span> {data.tag}</div>
          <h1 style={s.heroTitle}>{data.title}</h1>
          <p style={s.heroDesc}>{data.subtitle}</p>
        </div>

        {/* Featured + Side */}
        <div className="fu" style={{ ...s.twoCol, animationDelay: "0.08s" }}>

          {/* Featured */}
          <div style={s.featuredCard}>
            {/* Image */}
            <div style={{ ...s.featuredImg, background: data.featured.imageBg }}>
              <span style={{ fontSize: 40, opacity: 0.85 }}>🏛️</span>
              <div style={s.imgOverlay} />
              <div style={s.matchPill}>{data.featured.match}% Match</div>
            </div>
            {/* Content */}
            <div style={s.featuredContent}>
              <h3 style={s.featuredName}>{data.featured.name}</h3>
              <div style={s.locationRow}>
                <span style={{ fontSize: 11 }}>📍</span>
                <span style={s.locationText}>{data.featured.location}</span>
              </div>
              <div style={s.tagRow}>
                {data.featured.tags.map((t) => (
                  <span key={t} style={s.tag}>{t}</span>
                ))}
              </div>
              <button style={s.applyBtn}>⚡ Apply with AI</button>
            </div>
          </div>

          {/* Side */}
          <div style={s.sideCard}>
            <div style={s.sideTop}>
              <div style={s.sideIconWrap}><span style={{ fontSize: 18 }}>🎓</span></div>
              <span style={s.sideMatchBadge}>{data.sideCard.match}% Match</span>
            </div>
            <h4 style={s.sideName}>{data.sideCard.name}</h4>
            <p style={s.sideDesc}>{data.sideCard.description}</p>
            <div style={s.deadlineRow}>
              <span style={s.deadlineLabel}>Deadline:</span>
              <span style={s.deadlineVal}>{data.sideCard.deadline}</span>
            </div>
            <button style={s.detailsBtn}>Details →</button>
          </div>
        </div>

        {/* Strategic Comparison */}
        <div className="fu" style={{ animationDelay: "0.14s" }}>
          <h3 style={s.sectionTitle}>
            <span style={{ color: "#7c3aed" }}>✦</span> Strategic Comparison
          </h3>
          <div style={s.table}>
            {/* Header */}
            <div style={s.tableHeader}>
              <span style={{ ...s.th, flex: 1.2 }}>Institution</span>
              <span style={{ ...s.th, flex: 1 }}>Annual Tuition</span>
              <span style={{ ...s.th, flex: 0.9 }}>Country</span>
              <span style={{ ...s.th, flex: 1.8 }}>Scholarship Odds</span>
              <span style={{ ...s.th, flex: 0.4 }}>Action</span>
            </div>
            {/* Rows */}
            {data.comparison.map((row, i) => (
              <div key={row.name} style={{ ...s.tableRow, backgroundColor: i % 2 === 0 ? "#fff" : "#faf9fc" }}>
                <span style={{ ...s.td, flex: 1.2, fontWeight: 700, color: "#1a1a2e" }}>{row.name}</span>
                <span style={{ ...s.td, flex: 1, color: "#5b21b6", fontWeight: 600 }}>{row.tuition}</span>
                <span style={{ ...s.td, flex: 0.9 }}>
                  <span style={{ fontSize: 14, marginRight: 5 }}>{row.country}</span>
                  <span style={{ fontSize: 11, color: "#6b7280" }}>{row.countryName}</span>
                </span>
                <div style={{ flex: 1.8, display: "flex", alignItems: "center" }}>
                  <ScholarshipBar pct={row.scholarship} label={row.scholarshipLabel} />
                </div>
                <div style={{ flex: 0.4, display: "flex", justifyContent: "center" }}>
                  <button style={s.addBtn}>
                    <span style={{ fontSize: 16, color: "#7c3aed", fontWeight: 700 }}>＋</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info cards row */}
        <div className="fu" style={{ ...s.twoCol, animationDelay: "0.2s" }}>
          {/* Scholarship */}
          <div style={s.infoCard}>
            <h4 style={s.infoTitle}>{data.scholarship.title}</h4>
            <p style={s.infoDesc}>{data.scholarship.description}</p>
            <button style={s.infoLink}>{data.scholarship.cta}</button>
          </div>
          {/* Visa */}
          <div style={s.infoCard}>
            <h4 style={s.infoTitle}>{data.visa.title}</h4>
            <p style={s.infoDesc}>{data.visa.description}</p>
            <button style={s.infoLink}>{data.visa.cta}</button>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="fu" style={{ ...s.ctaBanner, animationDelay: "0.26s" }}>
          <p style={s.ctaEyebrow}>{data.cta.eyebrow}</p>
          <h2 style={s.ctaTitle}>{data.cta.title}</h2>
          <p style={s.ctaSubtitle}>{data.cta.subtitle}</p>
          <div style={s.ctaBtns}>
            <button
              style={s.ctaPrimary}
              onClick={() => {
                // play exit transform then navigate
                setExiting(true);
                setTimeout(() => {
                  if (typeof onNavigate === "function") onNavigate("line");
                }, 420);
              }}
            >
              {data.cta.primary}
            </button>
            <button style={s.ctaSecondary}>{data.cta.secondary}</button>
          </div>
        </div>

      </div>

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        {[
          { icon: "🏠", label: "Home", active: false },
          { icon: "🗺️", label: "Roadmap", active: false },
          { icon: "🤖", label: "AI Chat", active: false },
          { icon: "💡", label: "Insights", active: true },
          { icon: "⚙️", label: "Settings", active: false },
        ].map((item) => (
          <button key={item.label} style={s.navItem}>
            <span style={{ fontSize: 19 }}>{item.icon}</span>
            <span style={{ ...s.navLabel, color: item.active ? "#7c3aed" : "#9b9bab", fontWeight: item.active ? 700 : 400 }}>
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
    maxWidth: 520,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#fff",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "13px 20px",
    borderBottom: "1px solid #ececf1",
    position: "sticky", top: 0, zIndex: 10,
  },
  logo: { display: "flex", alignItems: "center", gap: 8 },
  logoStar: { fontSize: 16, color: "#7c3aed" },
  logoText: { fontSize: 15, fontWeight: 700, color: "#1a1a2e", letterSpacing: "-0.2px" },
  headerRight: { display: "flex", alignItems: "center", gap: 12 },
  avatar: {
    width: 31, height: 31, borderRadius: "50%",
    background: "linear-gradient(135deg,#7c3aed,#db2777)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: 12, fontWeight: 700,
  },

  scroll: {
    flex: 1, padding: "18px 16px 16px",
    display: "flex", flexDirection: "column", gap: 16,
    overflowY: "auto",
  },

  analysisTag: {
    display: "flex", alignItems: "center", gap: 6,
    fontSize: 10, fontWeight: 700, color: "#7c3aed",
    letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6,
  },
  heroTitle: { fontSize: 22, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.5px", marginBottom: 8 },
  heroDesc: { fontSize: 12.5, color: "#6b7280", lineHeight: 1.65 },

  twoCol: { display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 12 },

  // Featured
  featuredCard: { backgroundColor: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" },
  featuredImg: {
    height: 110, display: "flex", alignItems: "center", justifyContent: "center",
    position: "relative", overflow: "hidden",
  },
  imgOverlay: {
    position: "absolute", inset: 0,
    background: "linear-gradient(to bottom,transparent 40%,rgba(0,0,0,0.25))",
  },
  matchPill: {
    position: "absolute", top: 10, right: 10,
    fontSize: 10, fontWeight: 700, color: "#fff",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    padding: "3px 9px", borderRadius: 99,
  },
  featuredContent: { padding: "14px 14px 16px" },
  featuredName: { fontSize: 14, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.2px", marginBottom: 5, lineHeight: 1.3 },
  locationRow: { display: "flex", alignItems: "center", gap: 4, marginBottom: 10 },
  locationText: { fontSize: 11, color: "#6b7280" },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 },
  tag: {
    fontSize: 10, fontWeight: 600, color: "#5b21b6",
    backgroundColor: "#f3eeff", padding: "2px 8px",
    borderRadius: 99, border: "1px solid #e9d5ff",
  },
  applyBtn: {
    width: "100%",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    color: "#fff", fontWeight: 700, fontSize: 12.5,
    borderRadius: 99, padding: "9px",
    boxShadow: "0 3px 10px rgba(124,58,237,0.3)",
  },

  // Side card
  sideCard: {
    backgroundColor: "#fff", borderRadius: 18, padding: "14px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    display: "flex", flexDirection: "column", gap: 8,
  },
  sideTop: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  sideIconWrap: {
    width: 34, height: 34, borderRadius: 10,
    background: "linear-gradient(135deg,#f3eeff,#e9d5ff)",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  sideMatchBadge: {
    fontSize: 10, fontWeight: 700, color: "#5b21b6",
    backgroundColor: "#f3eeff", padding: "3px 8px", borderRadius: 99,
    border: "1px solid #e9d5ff",
  },
  sideName: { fontSize: 14, fontWeight: 800, color: "#1a1a2e", lineHeight: 1.3, letterSpacing: "-0.2px" },
  sideDesc: { fontSize: 11, color: "#6b7280", lineHeight: 1.55, flex: 1 },
  deadlineRow: { display: "flex", gap: 5 },
  deadlineLabel: { fontSize: 11, color: "#9b9bab" },
  deadlineVal: { fontSize: 11, fontWeight: 700, color: "#1a1a2e" },
  detailsBtn: { fontSize: 12, fontWeight: 700, color: "#7c3aed", marginTop: 2, cursor: "pointer", background: "none", border: "none" },

  // Section title
  sectionTitle: { fontSize: 17, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.3px", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 },

  // Table
  table: { backgroundColor: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" },
  tableHeader: {
    display: "flex", alignItems: "center",
    padding: "10px 14px",
    borderBottom: "1px solid #f0edf8",
    backgroundColor: "#faf9fc",
  },
  th: { fontSize: 9.5, fontWeight: 700, color: "#9b9bab", letterSpacing: "0.07em", textTransform: "uppercase" },
  tableRow: {
    display: "flex", alignItems: "center",
    padding: "12px 14px",
    borderBottom: "1px solid #f5f3fb",
  },
  td: { fontSize: 12.5, color: "#3a3a4c" },
  addBtn: {
    width: 26, height: 26, borderRadius: "50%",
    border: "1.5px solid #e9d5ff",
    display: "flex", alignItems: "center", justifyContent: "center",
    backgroundColor: "#f9f5ff", cursor: "pointer",
  },

  // Info cards
  infoCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: "14px 14px 16px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    display: "flex", flexDirection: "column", gap: 7,
  },
  infoTitle: { fontSize: 13, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.2px" },
  infoDesc: { fontSize: 11.5, color: "#6b7280", lineHeight: 1.6, flex: 1 },
  infoLink: { fontSize: 10.5, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.04em", cursor: "pointer", textAlign: "left" },

  // CTA
  ctaBanner: {
    background: "linear-gradient(135deg,#1e1248 0%,#3b1a8a 50%,#4c1d95 100%)",
    borderRadius: 20, padding: "28px 20px 24px",
    textAlign: "center",
    boxShadow: "0 4px 24px rgba(124,58,237,0.35)",
  },
  ctaEyebrow: { fontSize: 11, fontWeight: 700, color: "rgba(196,181,253,0.9)", letterSpacing: "0.08em", marginBottom: 10 },
  ctaTitle: { fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.4px", lineHeight: 1.25, marginBottom: 10 },
  ctaSubtitle: { fontSize: 12.5, color: "rgba(255,255,255,0.7)", lineHeight: 1.65, marginBottom: 22, maxWidth: 320, margin: "0 auto 22px" },
  ctaBtns: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" },
  ctaPrimary: {
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
    color: "#fff", fontWeight: 700, fontSize: 13.5,
    borderRadius: 99, padding: "12px 22px",
    boxShadow: "0 4px 16px rgba(124,58,237,0.45)",
  },
  ctaSecondary: {
    backgroundColor: "rgba(255,255,255,0.15)",
    color: "#fff", fontWeight: 600, fontSize: 13.5,
    borderRadius: 99, padding: "12px 22px",
    border: "1px solid rgba(255,255,255,0.25)",
  },

  // Nav
  bottomNav: {
    backgroundColor: "#fff", borderTop: "1px solid #ececf1",
    display: "flex", justifyContent: "space-around", padding: "8px 0 12px",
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