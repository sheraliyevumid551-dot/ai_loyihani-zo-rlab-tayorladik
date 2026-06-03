import { useEffect, useRef, useState } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const resultData = {
  confidence: 94,
  title: "Your Talent DNA",
  subtitle: "Architect of Innovation",
  description:
    "Our neural engines have processed 48 performance vectors to map your professional potential. You exhibit a rare synthesis of analytical depth and creative strategy.",
  primaryDomain: "System Architecture",
  growthVelocity: "+12% Monthly",
  peerPercentile: "Top 2.4%",
  skills: [
    { label: "LOGIC", angle: 90, value: 88 },
    { label: "CREATIVITY", angle: 162, value: 92 },
    { label: "COMMUNICATION", angle: 234, value: 72 },
    { label: "CODING", angle: 306, value: 80 },
    { label: "LEADERSHIP", angle: 18, value: 76 },
  ],
  corePersona: {
    quote:
      '"The Strategic Visionary: A mind that synthesizes complex datasets into actionable narratives, excelling in high-ambiguity environments."',
    traits: [
      { label: "Emotional Intelligence", level: "HIGH", color: "#7c3aed" },
      { label: "Risk Tolerance", level: "MODERATE", color: "#0ea5e9" },
      { label: "Cognitive Load Capacity", level: "ELITE", color: "#6d28d9" },
    ],
  },
  recommendedPath: {
    description:
      "Based on your Logic and Communication peaks, you are perfectly suited for:",
    path: "AI Product Strategy",
  },
  skillBars: [
    {
      label: "CREATIVITY",
      score: 92,
      max: 100,
      description: "Exceptional ability to connect disparate concepts.",
    },
    {
      label: "LOGIC",
      score: 88,
      max: 100,
      description: "Strong algorithmic thinking and pattern recognition.",
    },
    {
      label: "LEADERSHIP",
      score: 76,
      max: 100,
      description: "Developing influence and team synchronization skills.",
    },
  ],
  marketTags: ["Tech Lead", "UX Architect", "R&D Scientist"],
};

// ─── Radar Chart ─────────────────────────────────────────────────────────────
function RadarChart({ skills }) {
  const cx = 130, cy = 130, r = 90;
  const levels = [0.25, 0.5, 0.75, 1];

  const toXY = (angle, radius) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const skillPoints = skills.map((s) => toXY(s.angle, (s.value / 100) * r));
  const polyPoints = skillPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg width="260" height="260" viewBox="0 0 260 260">
      {/* Grid rings */}
      {levels.map((l, i) => {
        const pts = skills.map((s) => toXY(s.angle, r * l));
        return (
          <polygon
            key={i}
            points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke="#e8e0f7"
            strokeWidth="1"
          />
        );
      })}
      {/* Axis lines */}
      {skills.map((s, i) => {
        const end = toXY(s.angle, r);
        return (
          <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="#e8e0f7" strokeWidth="1" />
        );
      })}
      {/* Data polygon */}
      <polygon points={polyPoints} fill="rgba(124,58,237,0.15)" stroke="#7c3aed" strokeWidth="2" />
      {/* Dots */}
      {skillPoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#7c3aed" />
      ))}
      {/* Labels */}
      {skills.map((s, i) => {
        const pos = toXY(s.angle, r + 18);
        return (
          <text
            key={i}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="9"
            fontWeight="600"
            fill="#6b7280"
            fontFamily="'DM Sans', sans-serif"
            letterSpacing="0.08em"
          >
            {s.label}
          </text>
        );
      })}
    </svg>
  );
}

// ─── Animated Bar ─────────────────────────────────────────────────────────────
function AnimatedBar({ score, max, color = "#7c3aed" }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth((score / max) * 100), 300);
    return () => clearTimeout(t);
  }, [score, max]);

  return (
    <div style={styles.barBg}>
      <div
        style={{
          ...styles.barFill,
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, #a855f7)`,
          transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Results({ answers, onBack, onLogout, onNavigate }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(true), []);

  return (
    <div style={styles.shell}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; border: none; background: none; font-family: inherit; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50%      { transform: scale(1.04); }
        }
        .fade-up { animation: fadeUp 0.55s ease both; }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoStar}>✦</span>
          <span style={styles.logoText}>EduPath AI</span>
        </div>
        <div style={styles.headerRight}>
          <span style={{ fontSize: 18 }}>🔔</span>
          <div style={styles.avatar}>A</div>
        </div>
      </div>

      <div style={styles.scroll}>
        {/* Hero */}
        <div className="fade-up" style={{ ...styles.hero, animationDelay: "0s" }}>
          <div style={styles.heroLeft}>
            <p style={styles.analysisTag}>ANALYSIS COMPLETE</p>
            <h1 style={styles.heroTitle}>Your Talent DNA</h1>
            <h2 style={styles.heroSubtitle}>{resultData.subtitle}</h2>
            <p style={styles.heroDesc}>{resultData.description}</p>
          </div>
          <div style={styles.confidenceBadge}>
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#e8e0f7" strokeWidth="6" />
              <circle
                cx="40" cy="40" r="34"
                fill="none"
                stroke="url(#cg)"
                strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 34 * 0.94} ${2 * Math.PI * 34 * 0.06}`}
                strokeDashoffset={2 * Math.PI * 34 * 0.25}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <text x="40" y="37" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1a1a2e" fontFamily="'DM Sans',sans-serif">{resultData.confidence}%</text>
              <text x="40" y="52" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#9b9bab" fontFamily="'DM Sans',sans-serif" letterSpacing="0.06em">AI CONFIDENCE</text>
            </svg>
          </div>
        </div>

        {/* Skill Spectrum + Core Persona */}
        <div className="fade-up" style={{ ...styles.twoCol, animationDelay: "0.1s" }}>
          {/* Radar */}
          <div style={styles.card}>
            <p style={styles.cardTitle}>
              <span style={styles.cardIcon}>〜</span> Skill Spectrum
            </p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <RadarChart skills={resultData.skills} />
            </div>
            {/* Stats row */}
            <div style={styles.statsRow}>
              <div style={styles.statItem}>
                <p style={styles.statLabel}>Primary Domain</p>
                <p style={styles.statValue}>{resultData.primaryDomain}</p>
              </div>
              <div style={styles.statItem}>
                <p style={styles.statLabel}>Growth Velocity</p>
                <p style={styles.statValue}>{resultData.growthVelocity}</p>
              </div>
              <div style={styles.statItem}>
                <p style={styles.statLabel}>Peer Percentile</p>
                <p style={styles.statValue}>{resultData.peerPercentile}</p>
              </div>
            </div>
          </div>

          {/* Core Persona + Recommended */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={styles.card}>
              <p style={styles.cardTitle}>
                <span style={styles.cardIcon}>✦</span> Core Persona
              </p>
              <p style={styles.personaQuote}>{resultData.corePersona.quote}</p>
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 7 }}>
                {resultData.corePersona.traits.map((t) => (
                  <div key={t.label} style={styles.traitRow}>
                    <span style={styles.traitLabel}>{t.label}</span>
                    <span style={{ ...styles.traitBadge, backgroundColor: t.color }}>
                      {t.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Path */}
            <div style={styles.recommendCard}>
              <p style={styles.recommendTitle}>Recommended Path</p>
              <p style={styles.recommendDesc}>{resultData.recommendedPath.description}</p>
              <div style={styles.recommendPath}>
                <span style={{ fontSize: 16 }}>🤖</span>
                <span style={styles.recommendPathLabel}>{resultData.recommendedPath.path}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Skill Bars */}
        <div className="fade-up" style={{ ...styles.skillBarsCard, animationDelay: "0.2s" }}>
          <div style={styles.skillBarsGrid}>
            {resultData.skillBars.map((sb) => (
              <div key={sb.label} style={styles.skillBarItem}>
                <div style={styles.skillBarHeader}>
                  <span style={styles.skillBarLabel}>{sb.label}</span>
                  <span style={styles.skillBarScore}>
                    {sb.score}
                    <span style={styles.skillBarMax}>/{sb.max}</span>
                  </span>
                </div>
                <AnimatedBar score={sb.score} max={sb.max} />
                <p style={styles.skillBarDesc}>{sb.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Market Convergence */}
        <div className="fade-up" style={{ ...styles.marketCard, animationDelay: "0.3s" }}>
          <div style={styles.marketLeft}>
            <h3 style={styles.marketTitle}>Market Convergence</h3>
            <p style={styles.marketDesc}>
              Your unique talent mix is currently in high demand within the "Autonomous Systems" and
              "Human-Computer Interaction" sectors. The following visualization represents your
              alignment with top-tier industry roles.
            </p>
            <div style={styles.tagRow}>
              {resultData.marketTags.map((tag) => (
                <span key={tag} style={styles.tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={styles.neuronWrap}>
            <NeuronViz />
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={styles.bottomNav}>
        {[
          { icon: "🏠", label: "Home", active: false },
          { icon: "🗺️", label: "Roadmap", active: false },
          { icon: "🤖", label: "AI Chat", active: false },
          { icon: "✦", label: "Insights", active: true },
          { icon: "⚙️", label: "Settings", active: false },
        ].map((item) => (
          <button
            key={item.label}
            style={styles.navItem}
            onClick={() => {
              if (item.label === "Roadmap" && typeof onNavigate === "function") {
                onNavigate("career");
              }
            }}
          >
            <span style={{ fontSize: 19 }}>{item.icon}</span>
            <span style={{ ...styles.navLabel, color: item.active ? "#7c3aed" : "#9b9bab", fontWeight: item.active ? 600 : 400 }}>
              {item.label}
            </span>
            {item.active && <div style={styles.navActiveBar} />}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Neuron Visualization ─────────────────────────────────────────────────────
function NeuronViz() {
  const nodes = [
    { x: 80, y: 80, r: 6 },
    { x: 55, y: 50, r: 4 },
    { x: 110, y: 45, r: 5 },
    { x: 40, y: 90, r: 3.5 },
    { x: 120, y: 110, r: 4 },
    { x: 60, y: 115, r: 3 },
    { x: 95, y: 130, r: 4.5 },
    { x: 30, y: 60, r: 3 },
    { x: 130, y: 70, r: 3.5 },
  ];
  const edges = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,7],[2,8],[3,5],[4,6],[1,2],[5,6]
  ];

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      <defs>
        <radialGradient id="ng" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(124,58,237,0.18)" />
          <stop offset="100%" stopColor="rgba(124,58,237,0)" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="80" r="70" fill="url(#ng)" />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="rgba(124,58,237,0.3)"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r} fill="#7c3aed" opacity="0.7" />
      ))}
    </svg>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  shell: {
    fontFamily: "'DM Sans', sans-serif",
    backgroundColor: "#f4f4f8",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    maxWidth: 860,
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
  logoStar: { fontSize: 17, color: "#7c3aed" },
  logoText: { fontSize: 15, fontWeight: 700, color: "#1a1a2e", letterSpacing: "-0.2px" },
  headerRight: { display: "flex", alignItems: "center", gap: 12 },
  avatar: {
    width: 31, height: 31, borderRadius: "50%",
    background: "linear-gradient(135deg,#7c3aed,#db2777)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: 12, fontWeight: 700,
  },
  scroll: {
    flex: 1,
    padding: "20px 16px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    overflowY: "auto",
  },

  // Hero
  hero: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
  },
  heroLeft: { flex: 1 },
  analysisTag: {
    fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
    color: "#7c3aed", textTransform: "uppercase", marginBottom: 4,
  },
  heroTitle: {
    fontSize: 28, fontWeight: 800, color: "#1a1a2e",
    letterSpacing: "-0.6px", lineHeight: 1.15,
  },
  heroSubtitle: {
    fontSize: 22, fontWeight: 700,
    background: "linear-gradient(90deg,#7c3aed,#db2777)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    letterSpacing: "-0.4px", marginBottom: 10,
  },
  heroDesc: { fontSize: 13, color: "#6b7280", lineHeight: 1.6, maxWidth: 340 },
  confidenceBadge: { flexShrink: 0, marginTop: 4 },

  // Cards
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: "16px 16px 14px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  cardTitle: {
    fontSize: 13, fontWeight: 700, color: "#1a1a2e",
    marginBottom: 10, display: "flex", alignItems: "center", gap: 6,
  },
  cardIcon: { color: "#7c3aed", fontSize: 14 },

  statsRow: {
    display: "flex", justifyContent: "space-between",
    marginTop: 8, paddingTop: 12,
    borderTop: "1px solid #f0eef8",
  },
  statItem: { textAlign: "center" },
  statLabel: { fontSize: 9.5, color: "#9b9bab", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" },
  statValue: { fontSize: 12.5, fontWeight: 700, color: "#1a1a2e", marginTop: 2 },

  personaQuote: { fontSize: 12, color: "#5b21b6", lineHeight: 1.55, fontStyle: "italic" },
  traitRow: {
    display: "flex", alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f9f7ff",
    borderRadius: 8,
    padding: "6px 10px",
  },
  traitLabel: { fontSize: 12, fontWeight: 500, color: "#3a3a4c" },
  traitBadge: {
    fontSize: 9.5, fontWeight: 700, color: "#fff",
    padding: "2px 7px", borderRadius: 99, letterSpacing: "0.06em",
  },

  recommendCard: {
    background: "linear-gradient(135deg,#4c1d95,#7c3aed)",
    borderRadius: 18,
    padding: "16px 16px 18px",
    flex: 1,
  },
  recommendTitle: { fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 6 },
  recommendDesc: { fontSize: 11.5, color: "rgba(255,255,255,0.8)", lineHeight: 1.55, marginBottom: 12 },
  recommendPath: {
    display: "flex", alignItems: "center", gap: 8,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 10, padding: "8px 12px",
  },
  recommendPathLabel: { fontSize: 13, fontWeight: 700, color: "#fff" },

  // Skill bars
  skillBarsCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: "16px 18px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  skillBarsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 16,
  },
  skillBarItem: {},
  skillBarHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 },
  skillBarLabel: { fontSize: 10, fontWeight: 700, color: "#9b9bab", letterSpacing: "0.1em" },
  skillBarScore: { fontSize: 18, fontWeight: 800, color: "#1a1a2e" },
  skillBarMax: { fontSize: 12, fontWeight: 400, color: "#c0c0cc" },
  barBg: { height: 5, borderRadius: 99, backgroundColor: "#f0eef8", overflow: "hidden", marginBottom: 6 },
  barFill: { height: "100%", borderRadius: 99 },
  skillBarDesc: { fontSize: 11, color: "#9b9bab", lineHeight: 1.5 },

  // Market
  marketCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: "18px 18px 20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  marketLeft: { flex: 1 },
  marketTitle: { fontSize: 17, fontWeight: 800, color: "#1a1a2e", marginBottom: 8, letterSpacing: "-0.3px" },
  marketDesc: { fontSize: 12.5, color: "#6b7280", lineHeight: 1.65, marginBottom: 14 },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 8 },
  tag: {
    fontSize: 11.5, fontWeight: 600,
    color: "#5b21b6", backgroundColor: "#f3eeff",
    padding: "4px 12px", borderRadius: 99,
    border: "1px solid #e9d5ff",
  },
  neuronWrap: {
    flexShrink: 0,
    width: 160, height: 160,
    borderRadius: "50%",
    border: "1.5px dashed #ddd6fe",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden",
  },

  // Bottom Nav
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
  navActiveBar: {
    position: "absolute", top: -8,
    width: 24, height: 3, borderRadius: "0 0 4px 4px",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
  },
};