import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const roadmapData = {
  name: "Alex's Future Path",
  subtitle: "AI has analyzed 12 learning behaviors to generate this specialized career roadmap.",
  phases: [
    {
      id: 1,
      phase: "PHASE 01: BEGINNER",
      title: "Logic Foundations",
      description:
        "Mastering the core principles of algorithmic thinking through interactive spatial puzzles.",
      status: "completed",
      statusLabel: "COMPLETED",
      tags: ["Pattern Recognition", "Boolean Basics"],
      progress: 100,
      color: "#7c3aed",
      icon: "✓",
    },
    {
      id: 2,
      phase: "PHASE 02: INTERMEDIATE",
      title: "Robotics Engineering",
      description:
        "Applying complex logic to virtual robotics simulation and motion sensor programming.",
      status: "in-progress",
      statusLabel: "IN PROGRESS — 63%",
      tags: [],
      progress: 63,
      color: "#7c3aed",
      icon: "🚀",
      avatars: ["A", "B"],
    },
    {
      id: 3,
      phase: "PHASE 03: ADVANCED",
      title: "AI Systems Design",
      description:
        "Building intelligent agents that adapt to complex real-world environmental problems.",
      status: "locked",
      statusLabel: "LOCKED",
      tags: [],
      progress: 0,
      color: "#c4b5fd",
      icon: "🔒",
    },
  ],
  milestones: [
    { id: 1, label: "Pixel Soldier", icon: "🎯", unlocked: true },
    { id: 2, label: "Code Master", icon: "🏆", unlocked: true },
    { id: 3, label: "???", icon: "?", unlocked: false },
  ],
  milestonesCount: 4,
};

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ pct, color = "#7c3aed" }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 500); return () => clearTimeout(t); }, [pct]);
  return (
    <div style={{ height: 5, borderRadius: 99, backgroundColor: "#ede9f8", overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${w}%`, borderRadius: 99,
        background: `linear-gradient(90deg, ${color}, #a855f7)`,
        transition: "width 1.1s cubic-bezier(.4,0,.2,1)",
      }} />
    </div>
  );
}

// ─── Phase Card ───────────────────────────────────────────────────────────────
function PhaseCard({ phase, index }) {
  const isCompleted = phase.status === "completed";
  const isInProgress = phase.status === "in-progress";
  const isLocked = phase.status === "locked";

  return (
    <div style={{ display: "flex", gap: 0, position: "relative" }}>
      {/* Timeline column */}
      <div style={s.timelineCol}>
        <div style={{
          ...s.timelineDot,
          background: isLocked
            ? "#e5e7eb"
            : isCompleted
            ? "linear-gradient(135deg,#7c3aed,#a855f7)"
            : "linear-gradient(135deg,#7c3aed,#db2777)",
          boxShadow: isLocked ? "none" : "0 0 0 4px rgba(124,58,237,0.15)",
        }}>
          <span style={{ fontSize: isLocked ? 14 : 13, color: "#fff" }}>
            {isLocked ? "🔒" : isCompleted ? "✓" : phase.icon}
          </span>
        </div>
        {index < roadmapData.phases.length - 1 && (
          <div style={{
            ...s.timelineLine,
            background: isCompleted
              ? "linear-gradient(180deg,#7c3aed,#c4b5fd)"
              : "#e5e7eb",
          }} />
        )}
      </div>

      {/* Card */}
      <div style={{
        ...s.phaseCard,
        opacity: isLocked ? 0.6 : 1,
        border: isInProgress ? "1.5px solid #c4b5fd" : "1.5px solid #f0edf8",
      }}>
        <div style={s.phaseHeader}>
          <div style={s.phaseMeta}>
            <p style={s.phaseLabel}>{phase.phase}</p>
            <h3 style={s.phaseTitle}>{phase.title}</h3>
          </div>
          <span style={{
            ...s.statusBadge,
            color: isCompleted ? "#059669" : isInProgress ? "#7c3aed" : "#9ca3af",
            backgroundColor: isCompleted ? "#ecfdf5" : isInProgress ? "#faf5ff" : "#f3f4f6",
          }}>
            {phase.statusLabel}
          </span>
        </div>

        <p style={s.phaseDesc}>{phase.description}</p>

        {phase.tags.length > 0 && (
          <div style={s.tagRow}>
            {phase.tags.map((tag) => (
              <span key={tag} style={s.tag}>{tag}</span>
            ))}
          </div>
        )}

        {isInProgress && (
          <div style={{ marginTop: 12 }}>
            <ProgressBar pct={phase.progress} />
            <div style={s.avatarRow}>
              {phase.avatars?.map((a, i) => (
                <div key={i} style={{
                  ...s.avatarBubble,
                  marginLeft: i > 0 ? -8 : 0,
                  background: i === 0 ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "linear-gradient(135deg,#db2777,#f43f5e)",
                }}>
                  {a}
                </div>
              ))}
              <span style={s.avatarLabel}>+4</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function LearningRoadmap({ answers, onBack, onLogout, onNavigate }) {
  return (
    <div style={s.shell}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button{cursor:pointer;border:none;background:none;font-family:inherit;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .55s ease both;}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .spin{animation:spin 8s linear infinite;}
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}>
          <span style={s.logoStar}>✦</span>
          <span style={s.logoText}>EduPath AI</span>
        </div>
        <span style={{ fontSize: 18, cursor: "pointer" }}>🔔</span>
      </div>

      <div style={s.scroll}>

        {/* Hero */}
        <div className="fu" style={{ textAlign: "center", animationDelay: "0s", paddingTop: 8 }}>
          <div style={s.heroIcon}>
            <span className="spin" style={{ fontSize: 22, display: "block" }}>✦</span>
          </div>
          <h1 style={s.heroTitle}>{roadmapData.name}</h1>
          <p style={s.heroDesc}>{roadmapData.subtitle}</p>
        </div>

        {/* Timeline */}
        <div className="fu" style={{ animationDelay: "0.08s", paddingLeft: 8 }}>
          {roadmapData.phases.map((phase, i) => (
            <PhaseCard key={phase.id} phase={phase} index={i} />
          ))}
        </div>

        {/* Milestones */}
        <div className="fu" style={{ ...s.milestonesSection, animationDelay: "0.18s" }}>
          <div style={s.milestonesHeader}>
            <div>
              <h3 style={s.milestonesTitle}>Milestones Achieved</h3>
              <p style={s.milestonesSubtitle}>Unlocked {roadmapData.milestonesCount} special badges</p>
            </div>
            <button style={s.viewAllBtn}>VIEW ALL</button>
          </div>

          <div style={s.badgesRow}>
            {roadmapData.milestones.map((m) => (
              <div key={m.id} style={s.badgeItem}>
                <div style={{
                  ...s.badgeIcon,
                  background: m.unlocked ? "linear-gradient(135deg,#f3eeff,#e9d5ff)" : "#f3f4f6",
                  border: m.unlocked ? "2px solid #c4b5fd" : "2px solid #e5e7eb",
                  opacity: m.unlocked ? 1 : 0.5,
                }}>
                  <span style={{ fontSize: 22 }}>{m.unlocked ? m.icon : "❓"}</span>
                </div>
                <p style={{ ...s.badgeLabel, color: m.unlocked ? "#5b21b6" : "#9ca3af" }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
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
          <button
            key={item.label}
            style={s.navItem}
            onClick={() => {
              if (item.label === "AI Chat" && typeof onNavigate === "function") {
                onNavigate("aichat");
              }
            }}
          >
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
    padding: "20px 20px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 18,
    overflowY: "auto",
  },

  // Hero
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: "50%",
    background: "linear-gradient(135deg,#7c3aed,#a855f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 14px",
    boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
  },
  heroTitle: { fontSize: 24, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.5px", marginBottom: 8 },
  heroDesc: { fontSize: 13, color: "#6b7280", lineHeight: 1.65, maxWidth: 300, margin: "0 auto" },

  // Timeline
  timelineCol: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: 44,
    flexShrink: 0,
  },
  timelineDot: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
    flexShrink: 0,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 24,
    borderRadius: 99,
    margin: "4px 0",
  },

  // Phase card
  phaseCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: "14px 16px 16px",
    marginBottom: 14,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  phaseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 8,
  },
  phaseMeta: { flex: 1 },
  phaseLabel: {
    fontSize: 9.5,
    fontWeight: 700,
    color: "#9b9bab",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    marginBottom: 3,
  },
  phaseTitle: { fontSize: 18, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.3px" },
  statusBadge: {
    fontSize: 9.5,
    fontWeight: 700,
    letterSpacing: "0.06em",
    padding: "3px 8px",
    borderRadius: 99,
    flexShrink: 0,
    whiteSpace: "nowrap",
  },
  phaseDesc: { fontSize: 12.5, color: "#6b7280", lineHeight: 1.6 },
  tagRow: { display: "flex", gap: 7, marginTop: 10, flexWrap: "wrap" },
  tag: {
    fontSize: 11,
    fontWeight: 600,
    color: "#5b21b6",
    backgroundColor: "#f3eeff",
    padding: "3px 10px",
    borderRadius: 99,
    border: "1px solid #e9d5ff",
  },
  avatarRow: { display: "flex", alignItems: "center", marginTop: 10 },
  avatarBubble: {
    width: 26,
    height: 26,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    border: "2px solid #fff",
  },
  avatarLabel: { fontSize: 11, color: "#9b9bab", fontWeight: 600, marginLeft: 8 },

  // Milestones
  milestonesSection: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: "18px 18px 20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  milestonesHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  milestonesTitle: { fontSize: 17, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.3px" },
  milestonesSubtitle: { fontSize: 11.5, color: "#9b9bab", marginTop: 2 },
  viewAllBtn: { fontSize: 11.5, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.05em", cursor: "pointer" },
  badgesRow: { display: "flex", gap: 20, justifyContent: "center" },
  badgeItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: 8 },
  badgeIcon: {
    width: 64,
    height: 64,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeLabel: { fontSize: 11.5, fontWeight: 600, textAlign: "center" },

  // Nav
  bottomNav: {
    backgroundColor: "#fff",
    borderTop: "1px solid #ececf1",
    display: "flex",
    justifyContent: "space-around",
    padding: "8px 0 12px",
  },
  navItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    padding: "4px 10px",
    position: "relative",
  },
  navLabel: { fontSize: 10, letterSpacing: "0.01em" },
  navBar: {
    position: "absolute",
    top: -8,
    width: 24,
    height: 3,
    borderRadius: "0 0 4px 4px",
    background: "linear-gradient(90deg,#7c3aed,#a855f7)",
  },
};