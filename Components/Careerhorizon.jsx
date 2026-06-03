import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const data = {
  subtitle: "AI ANALYSIS COMPLETE",
  title: "Future Career Horizon",
  description:
    "Based on your child's aptitude for logic, creative problem-solving, and digital literacy, we've identified 3 high-impact pathways for 2030.",

  featuredCareer: {
    title: "AI Engineer",
    tag: "NEXT-GEN COMPUTING",
    match: 92,
    stats: [
      { label: "AVG. SALARY", value: "$185k+" },
      { label: "JOB DEMAND", value: "+42%", trend: "up" },
      { label: "AUTOMATION RISK", value: "Very Low" },
    ],
    insight:
      '"Your child\'s performance in Python, Logic and Mathematical Patterns ranks in the top 1% of their cohort. They possess the rare hybrid of technical precision and ethical reasoning required for AI alignment."',
    chartBars: [40, 55, 50, 65, 90],
  },

  sideCareer: {
    title: "Cybersecurity Expert",
    badge: "HIGH SECURITY",
    description: "Protects digital assets through neural encryption and behavioral analysis.",
    matchProbability: 88,
  },

  creativeCareer: {
    badge: "CREATIVE ELITE",
    title: "Spatial Experience Designer",
    creativityScore: 96,
    salaryRange: "$95k–$160k",
  },

  roadmap: {
    title: "Learning Roadmap",
    steps: [
      { icon: "🎓", label: "Foundations", active: false },
      { icon: "💻", label: "Core Skills", active: true },
      { icon: "🔬", label: "Advanced", active: false },
      { icon: "💡", label: "Insights", active: false },
      { icon: "⚙️", label: "Settings", active: false },
    ],
    tip: "Accelerated path identified: Potential to skip 12 months of prerequisite courses.",
  },

  cta: {
    prompt: "Ready to unlock their potential?",
    description:
      "Generate a personalized curriculum designed by AI and mentored by industry veterans.",
    buttonLabel: "Start Path Discovery",
  },
};

// ─── Animated bar ─────────────────────────────────────────────────────────────
function AnimBar({ pct, color = "#7c3aed", height = 5 }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 400); return () => clearTimeout(t); }, [pct]);
  return (
    <div style={{ height, borderRadius: 99, backgroundColor: "#ede9f8", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${w}%`, borderRadius: 99, background: `linear-gradient(90deg,${color},#a855f7)`, transition: "width 1.1s cubic-bezier(.4,0,.2,1)" }} />
    </div>
  );
}

// ─── Mini bar chart ───────────────────────────────────────────────────────────
function BarChart({ bars }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 600); return () => clearTimeout(t); }, []);
  const max = Math.max(...bars);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 64 }}>
      {bars.map((v, i) => (
        <div key={i} style={{
          flex: 1, borderRadius: "4px 4px 0 0",
          background: i === bars.length - 1 ? "linear-gradient(180deg,#7c3aed,#4c1d95)" : "rgba(124,58,237,0.18)",
          height: show ? `${(v / max) * 100}%` : "4%",
          transition: `height 0.8s cubic-bezier(.4,0,.2,1) ${i * 0.08}s`,
        }} />
      ))}
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function CareerHorizon({ answers, onBack, onLogout, onNavigate }) {
  return (
    <div style={s.shell}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        button{cursor:pointer;border:none;background:none;font-family:inherit;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .5s ease both;}
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <div style={s.logo}><span style={s.logoStar}>✦</span><span style={s.logoText}>EduPath AI</span></div>
        <div style={s.headerRight}><span style={{fontSize:18}}>🔔</span><div style={s.avatar}>A</div></div>
      </div>

      <div style={s.scroll}>

        {/* Hero */}
        <div className="fu" style={{animationDelay:"0s"}}>
          <div style={s.analysisTag}>
            <span style={s.analysisDot}>✦</span>
            <span>AI ANALYSIS COMPLETE</span>
          </div>
          <h1 style={s.heroTitle}>Future Career Horizon</h1>
          <p style={s.heroDesc}>{data.description}</p>
        </div>

        {/* Top row: Featured + Side */}
        <div className="fu" style={{...s.twoCol, animationDelay:"0.08s"}}>

          {/* Featured Career */}
          <div style={s.featuredCard}>
            <div style={s.featuredTop}>
              <div>
                <p style={s.careerTag}>{data.featuredCareer.tag}</p>
                <h3 style={s.careerTitle}>{data.featuredCareer.title}</h3>
              </div>
              <div style={s.matchBadge}>
                <span style={s.matchNum}>{data.featuredCareer.match}%</span>
                <span style={s.matchLabel}>MATCH</span>
              </div>
            </div>

            <div style={s.statsRow}>
              {data.featuredCareer.stats.map((st) => (
                <div key={st.label} style={s.statBox}>
                  <p style={s.statLabel}>{st.label}</p>
                  <p style={s.statValue}>
                    {st.trend && <span style={{color:"#10b981",marginRight:3}}>↑</span>}
                    {st.value}
                  </p>
                </div>
              ))}
            </div>

            <div style={s.chartWrap}>
              <BarChart bars={data.featuredCareer.chartBars} />
            </div>

            <div style={s.insightBox}>
              <span style={s.insightTick}>✓</span>
              <p style={s.insightText}>{data.featuredCareer.insight}</p>
            </div>
          </div>

          {/* Side Career */}
          <div style={s.sideCard}>
            <div style={s.sideBadge}>
              <span style={s.shieldIcon}>🛡</span>
              <span style={s.sideBadgeLabel}>{data.sideCareer.badge}</span>
            </div>
            <h3 style={s.sideTitle}>{data.sideCareer.title}</h3>
            <p style={s.sideDesc}>{data.sideCareer.description}</p>
            <p style={s.matchProbLabel}>MATCH PROBABILITY</p>
            <AnimBar pct={data.sideCareer.matchProbability} />
            <p style={s.matchProbVal}>{data.sideCareer.matchProbability}%</p>
            <button style={s.viewBtn}>View Details</button>
          </div>
        </div>

        {/* Bottom row: Creative + Roadmap */}
        <div className="fu" style={{...s.twoCol, animationDelay:"0.16s"}}>

          {/* Creative Career */}
          <div style={s.creativeCard}>
            <div style={s.creativeTop}>
              <span style={s.creativeIcon}>✸</span>
              <span style={s.creativeBadge}>{data.creativeCareer.badge}</span>
            </div>
            <h3 style={s.creativeTitle}>{data.creativeCareer.title}</h3>
            <div style={s.creativeStats}>
              <div>
                <p style={s.statLabel}>CREATIVITY INDEX</p>
                <p style={{...s.statValue, color:"#7c3aed"}}>{data.creativeCareer.creativityScore}</p>
              </div>
              <div>
                <p style={s.statLabel}>SALARY RANGE</p>
                <p style={s.statValue}>{data.creativeCareer.salaryRange}</p>
              </div>
            </div>
            <AnimBar pct={data.creativeCareer.creativityScore} color="#06b6d4" />
            <button style={s.exploreBtn}>Explore Portfolio</button>
          </div>

          {/* Roadmap */}
          <div style={s.roadmapCard}>
            <h3 style={s.roadmapTitle}>{data.roadmap.title}</h3>
            <div style={s.roadmapSteps}>
              {data.roadmap.steps.map((step, i) => (
                <div key={i} style={s.roadmapStep}>
                  <div style={{
                    ...s.roadmapDot,
                    background: step.active ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "#e5e7f0",
                    boxShadow: step.active ? "0 0 0 3px rgba(124,58,237,0.2)" : "none",
                  }}>
                    <span style={{fontSize:14}}>{step.icon}</span>
                  </div>
                  <p style={{...s.roadmapLabel, color: step.active ? "#7c3aed" : "#9b9bab", fontWeight: step.active ? 700 : 400}}>
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
            {/* Connector line */}
            <div style={s.roadmapLine} />

            <div style={s.tipBox}>
              <span style={{color:"#7c3aed", marginRight:6}}>⚡</span>
              <p style={s.tipText}>{data.roadmap.tip}</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="fu" style={{...s.ctaSection, animationDelay:"0.24s"}}>
          <div style={s.ctaIconWrap}>
            <span style={{fontSize:28}}>🎯</span>
          </div>
          <p style={s.ctaPrompt}>{data.cta.prompt}</p>
          <p style={s.ctaDesc}>{data.cta.description}</p>
          <button style={s.ctaBtn}>{data.cta.buttonLabel}</button>
        </div>

      </div>

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        {[
          {icon:"🏠", label:"Home", active:false},
          {icon:"🗺️", label:"Roadmap", active:false},
          {icon:"🤖", label:"AI Chat", active:false},
          {icon:"✦", label:"Insights", active:false},
          {icon:"⚙️", label:"Settings", active:false},
        ].map((item) => (
          <button
            key={item.label}
            style={s.navItem}
            onClick={() => {
              if (item.label === "Settings" && typeof onNavigate === "function") {
                onNavigate("learning");
              }
            }}
          >
            <span style={{fontSize:19}}>{item.icon}</span>
            <span style={{...s.navLabel, color: item.active ? "#7c3aed":"#9b9bab", fontWeight: item.active ? 700:400}}>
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
  shell: { fontFamily:"'DM Sans',sans-serif", backgroundColor:"#f5f4f9", minHeight:"100vh", display:"flex", flexDirection:"column", maxWidth:860, margin:"0 auto" },
  header: { backgroundColor:"#fff", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"13px 20px", borderBottom:"1px solid #ececf1", position:"sticky", top:0, zIndex:10 },
  logo: { display:"flex", alignItems:"center", gap:8 },
  logoStar: { fontSize:16, color:"#7c3aed" },
  logoText: { fontSize:15, fontWeight:700, color:"#1a1a2e", letterSpacing:"-0.2px" },
  headerRight: { display:"flex", alignItems:"center", gap:12 },
  avatar: { width:31, height:31, borderRadius:"50%", background:"linear-gradient(135deg,#7c3aed,#db2777)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:700 },

  scroll: { flex:1, padding:"20px 16px 16px", display:"flex", flexDirection:"column", gap:14, overflowY:"auto" },

  analysisTag: { display:"flex", alignItems:"center", gap:6, fontSize:11, fontWeight:700, color:"#7c3aed", letterSpacing:"0.08em", marginBottom:6 },
  analysisDot: { fontSize:10 },
  heroTitle: { fontSize:28, fontWeight:800, color:"#1a1a2e", letterSpacing:"-0.5px", marginBottom:8 },
  heroDesc: { fontSize:13, color:"#6b7280", lineHeight:1.65 },

  twoCol: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 },

  // Featured
  featuredCard: { backgroundColor:"#fff", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" },
  featuredTop: { display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 },
  careerTag: { fontSize:9.5, fontWeight:700, color:"#9b9bab", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:3 },
  careerTitle: { fontSize:17, fontWeight:800, color:"#1a1a2e", letterSpacing:"-0.3px" },
  matchBadge: { display:"flex", flexDirection:"column", alignItems:"center", backgroundColor:"#f3eeff", borderRadius:10, padding:"6px 10px" },
  matchNum: { fontSize:18, fontWeight:800, color:"#7c3aed", lineHeight:1 },
  matchLabel: { fontSize:8.5, fontWeight:700, color:"#a78bfa", letterSpacing:"0.08em" },
  statsRow: { display:"flex", gap:10, marginBottom:12 },
  statBox: { flex:1, backgroundColor:"#f9f9fc", borderRadius:10, padding:"8px 10px" },
  statLabel: { fontSize:9, fontWeight:600, color:"#9b9bab", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:2 },
  statValue: { fontSize:13, fontWeight:700, color:"#1a1a2e" },
  chartWrap: { backgroundColor:"#f9f9fc", borderRadius:12, padding:"12px 12px 0", marginBottom:12 },
  insightBox: { display:"flex", gap:8, backgroundColor:"#f0f9ff", border:"1px solid #bae6fd", borderRadius:12, padding:"10px 12px" },
  insightTick: { color:"#0ea5e9", fontSize:13, marginTop:1, flexShrink:0 },
  insightText: { fontSize:11.5, color:"#0369a1", lineHeight:1.6, fontStyle:"italic" },

  // Side
  sideCard: { backgroundColor:"#fff", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.06)", display:"flex", flexDirection:"column" },
  sideBadge: { display:"flex", alignItems:"center", gap:6, marginBottom:10 },
  shieldIcon: { fontSize:16 },
  sideBadgeLabel: { fontSize:9.5, fontWeight:700, color:"#7c3aed", letterSpacing:"0.1em", backgroundColor:"#f3eeff", padding:"2px 8px", borderRadius:99 },
  sideTitle: { fontSize:17, fontWeight:800, color:"#1a1a2e", letterSpacing:"-0.3px", marginBottom:8, lineHeight:1.3 },
  sideDesc: { fontSize:12, color:"#6b7280", lineHeight:1.6, marginBottom:14, flex:1 },
  matchProbLabel: { fontSize:9, fontWeight:700, color:"#9b9bab", letterSpacing:"0.1em", marginBottom:6 },
  matchProbVal: { fontSize:13, fontWeight:700, color:"#7c3aed", textAlign:"right", marginTop:4, marginBottom:14 },
  viewBtn: { marginTop:"auto", backgroundColor:"#f3eeff", color:"#7c3aed", fontWeight:700, fontSize:13, borderRadius:10, padding:"9px", border:"1px solid #e9d5ff", cursor:"pointer" },

  // Creative
  creativeCard: { backgroundColor:"#fff", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.06)", display:"flex", flexDirection:"column", gap:10 },
  creativeTop: { display:"flex", alignItems:"center", gap:8 },
  creativeIcon: { fontSize:18, color:"#06b6d4" },
  creativeBadge: { fontSize:9.5, fontWeight:700, color:"#0891b2", letterSpacing:"0.1em", backgroundColor:"#ecfeff", padding:"2px 8px", borderRadius:99 },
  creativeTitle: { fontSize:17, fontWeight:800, color:"#1a1a2e", letterSpacing:"-0.3px", lineHeight:1.3 },
  creativeStats: { display:"flex", gap:14 },
  exploreBtn: { backgroundColor:"#ecfeff", color:"#0891b2", fontWeight:700, fontSize:13, borderRadius:10, padding:"9px", border:"1px solid #a5f3fc", cursor:"pointer", marginTop:2 },

  // Roadmap
  roadmapCard: { backgroundColor:"#fff", borderRadius:18, padding:"16px", boxShadow:"0 2px 10px rgba(0,0,0,0.06)", display:"flex", flexDirection:"column", gap:12 },
  roadmapTitle: { fontSize:16, fontWeight:800, color:"#1a1a2e", letterSpacing:"-0.3px" },
  roadmapSteps: { display:"flex", justifyContent:"space-between", position:"relative", zIndex:1 },
  roadmapLine: { position:"absolute", top:"50%", left:0, right:0, height:2, backgroundColor:"#ede9f8", zIndex:0, marginTop:-32 },
  roadmapStep: { display:"flex", flexDirection:"column", alignItems:"center", gap:6 },
  roadmapDot: { width:40, height:40, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center" },
  roadmapLabel: { fontSize:9.5, textAlign:"center", letterSpacing:"0.03em" },
  tipBox: { display:"flex", alignItems:"flex-start", gap:4, backgroundColor:"#faf5ff", border:"1px solid #e9d5ff", borderRadius:12, padding:"10px 12px", marginTop:"auto" },
  tipText: { fontSize:11.5, color:"#5b21b6", lineHeight:1.55 },

  // CTA
  ctaSection: { backgroundColor:"#fff", borderRadius:20, padding:"28px 20px 24px", textAlign:"center", boxShadow:"0 2px 10px rgba(0,0,0,0.06)" },
  ctaIconWrap: { width:60, height:60, borderRadius:"50%", background:"linear-gradient(135deg,#f3eeff,#e9d5ff)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" },
  ctaPrompt: { fontSize:15, fontWeight:700, color:"#1a1a2e", marginBottom:8 },
  ctaDesc: { fontSize:13, color:"#6b7280", lineHeight:1.65, marginBottom:20, maxWidth:320, margin:"0 auto 20px" },
  ctaBtn: { background:"linear-gradient(135deg,#7c3aed,#a855f7)", color:"#fff", fontWeight:700, fontSize:15, borderRadius:99, padding:"14px 40px", boxShadow:"0 4px 20px rgba(124,58,237,0.35)", letterSpacing:"-0.2px", cursor:"pointer", transition:"transform .15s", display:"inline-block" },

  // Nav
  bottomNav: { backgroundColor:"#fff", borderTop:"1px solid #ececf1", display:"flex", justifyContent:"space-around", padding:"8px 0 12px" },
  navItem: { display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"4px 10px", position:"relative" },
  navLabel: { fontSize:10, letterSpacing:"0.01em" },
  navBar: { position:"absolute", top:-8, width:24, height:3, borderRadius:"0 0 4px 4px", background:"linear-gradient(90deg,#7c3aed,#a855f7)" },
};