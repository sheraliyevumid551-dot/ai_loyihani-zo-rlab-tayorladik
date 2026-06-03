import { useState } from "react";

const EduPathSettings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [aiSensitivity, setAiSensitivity] = useState(75);
  const [activeTab, setActiveTab] = useState("settings");

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "roadmap", label: "Roadmap", icon: "📈" },
    { id: "ai", label: "AI Chat", icon: "💬" },
    { id: "insights", label: "Insights", icon: "📊" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  const styles = {
    container: {
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#f4f4f6",
      minHeight: "100vh",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative",
      paddingBottom: 80,
    },
    topBar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 20px 12px",
      background: "#fff",
      borderBottom: "1px solid #ebebeb",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontWeight: 700,
      fontSize: 17,
      color: "#1a1a2e",
    },
    logoIcon: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: "linear-gradient(135deg, #7c6df5 0%, #a78bfa 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
    },
    logoSpan: { color: "#7c6df5" },
    bellBtn: {
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: 20,
      color: "#888",
      padding: 4,
    },
    scrollArea: {
      padding: "20px 16px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
    },

    // Section
    sectionTitle: {
      fontSize: 18,
      fontWeight: 700,
      color: "#1a1a2e",
      marginBottom: 12,
      marginTop: 0,
    },
    card: {
      background: "#fff",
      borderRadius: 16,
      padding: "16px 18px",
      border: "1px solid #ebebeb",
    },

    // Appearance
    rowBetween: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    rowLabel: {
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    rowIcon: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: "#f0eeff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16,
    },
    labelTitle: { fontSize: 14, fontWeight: 600, color: "#1a1a2e" },
    labelSub: { fontSize: 12, color: "#888", marginTop: 1 },

    // Toggle
    toggle: (active) => ({
      width: 44,
      height: 24,
      borderRadius: 12,
      background: active ? "#7c6df5" : "#d0d0d8",
      position: "relative",
      cursor: "pointer",
      border: "none",
      transition: "background 0.2s",
      flexShrink: 0,
    }),
    toggleDot: (active) => ({
      position: "absolute",
      top: 3,
      left: active ? 23 : 3,
      width: 18,
      height: 18,
      borderRadius: "50%",
      background: "#fff",
      transition: "left 0.2s",
      boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
    }),

    // Theme switcher
    themeSwitcher: {
      display: "flex",
      background: "#f4f4f6",
      borderRadius: 10,
      padding: 3,
      gap: 3,
      marginTop: 14,
    },
    themeBtn: (active) => ({
      flex: 1,
      padding: "7px 0",
      borderRadius: 8,
      border: "none",
      cursor: "pointer",
      fontSize: 13,
      fontWeight: 600,
      background: active ? (theme === "dark" ? "#1a1a2e" : "#fff") : "transparent",
      color: active ? (theme === "dark" ? "#fff" : "#1a1a2e") : "#888",
      transition: "all 0.15s",
      boxShadow: active ? "0 1px 6px rgba(0,0,0,0.10)" : "none",
    }),

    // AI Sensitivity
    sliderRow: {
      display: "flex",
      alignItems: "center",
      gap: 12,
    },
    sliderWrap: { flex: 1 },
    slider: {
      width: "100%",
      accentColor: "#7c6df5",
      cursor: "pointer",
    },
    sliderLabels: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      color: "#aaa",
      marginTop: 4,
    },
    pct: {
      fontSize: 14,
      fontWeight: 700,
      color: "#7c6df5",
      minWidth: 36,
      textAlign: "right",
    },

    // Security
    securityCard: {
      background: "#fff",
      borderRadius: 16,
      border: "1px solid #ebebeb",
      overflow: "hidden",
    },
    secItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "14px 18px",
      cursor: "pointer",
    },
    secDivider: { height: 1, background: "#f0f0f0", margin: "0 18px" },
    securityRing: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#f0eeff",
      border: "3px solid #7c6df5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 12,
      fontWeight: 700,
      color: "#7c6df5",
      flexShrink: 0,
    },
    chevron: { color: "#bbb", fontSize: 16 },

    // Small 2-col cards
    miniGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
    },
    miniCard: {
      background: "#fff",
      borderRadius: 14,
      padding: "14px 16px",
      border: "1px solid #ebebeb",
      cursor: "pointer",
    },
    miniNotif: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "#7c6df5",
      marginBottom: 8,
    },
    miniTitle: { fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 3 },
    miniSub: { fontSize: 11, color: "#888", lineHeight: 1.4 },

    // List rows
    listCard: {
      background: "#fff",
      borderRadius: 16,
      border: "1px solid #ebebeb",
      overflow: "hidden",
    },
    listItem: {
      display: "flex",
      alignItems: "center",
      padding: "14px 18px",
      cursor: "pointer",
    },
    listItemText: { flex: 1, fontSize: 14, color: "#1a1a2e", fontWeight: 500 },
    listMeta: { fontSize: 13, color: "#aaa", marginRight: 8 },

    // Sign Out
    signOutBtn: {
      width: "100%",
      padding: "15px 0",
      borderRadius: 14,
      border: "1.5px solid #ff4d4d",
      background: "#fff",
      color: "#ff4d4d",
      fontWeight: 700,
      fontSize: 15,
      cursor: "pointer",
      letterSpacing: 0.2,
    },

    // Bottom Nav
    bottomNav: {
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: 480,
      background: "#fff",
      borderTop: "1px solid #ebebeb",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      padding: "8px 0 12px",
      zIndex: 100,
    },
    navItem: (active) => ({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 3,
      cursor: "pointer",
      color: active ? "#7c6df5" : "#aaa",
      background: "none",
      border: "none",
      padding: "4px 10px",
    }),
    navIcon: { fontSize: 20 },
    navLabel: (active) => ({
      fontSize: 10,
      fontWeight: active ? 700 : 400,
      color: active ? "#7c6df5" : "#aaa",
    }),
  };

  return (
    <div style={styles.container}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>🎓</div>
          EduPath <span style={styles.logoSpan}>AI</span>
        </div>
        <button style={styles.bellBtn}>🔔</button>
      </div>

      <div style={styles.scrollArea}>
        {/* Appearance */}
        <div>
          <p style={styles.sectionTitle}>Appearance</p>
          <div style={styles.card}>
            <div style={styles.rowBetween}>
              <div style={styles.rowLabel}>
                <div style={styles.rowIcon}>🌙</div>
                <div>
                  <div style={styles.labelTitle}>Dark Mode</div>
                  <div style={styles.labelSub}>Switch to a darker interface for night study</div>
                </div>
              </div>
              <button
                style={styles.toggle(darkMode)}
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle dark mode"
              >
                <div style={styles.toggleDot(darkMode)} />
              </button>
            </div>

            <div style={styles.themeSwitcher}>
              {["Light", "System", "Dark"].map((t) => (
                <button
                  key={t}
                  style={styles.themeBtn(theme === t.toLowerCase())}
                  onClick={() => setTheme(t.toLowerCase())}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Intelligence */}
        <div>
          <p style={styles.sectionTitle}>AI Intelligence</p>
          <div style={styles.card}>
            <div style={styles.rowBetween} className="mb-2">
              <div style={styles.rowLabel}>
                <div style={{ ...styles.rowIcon, background: "#f0eeff" }}>🤖</div>
                <div>
                  <div style={styles.labelTitle}>AI Sensitivity</div>
                  <div style={styles.labelSub}>Controls how creative or precise the AI assistant is</div>
                </div>
              </div>
              <span style={styles.pct}>{aiSensitivity}%</span>
            </div>
            <div style={{ marginTop: 14 }}>
              <input
                type="range"
                min={0}
                max={100}
                value={aiSensitivity}
                onChange={(e) => setAiSensitivity(Number(e.target.value))}
                style={styles.slider}
              />
              <div style={styles.sliderLabels}>
                <span>Precise</span>
                <span>Creative</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Privacy */}
        <div>
          <p style={styles.sectionTitle}>Security & Privacy</p>
          <div style={styles.securityCard}>
            <div style={styles.secItem}>
              <div style={styles.rowLabel}>
                <div style={styles.rowIcon}>🛡️</div>
                <div>
                  <div style={styles.labelTitle}>Privacy Dashboard</div>
                  <div style={styles.labelSub}>Manage your data and visibility</div>
                </div>
              </div>
              <span style={styles.chevron}>›</span>
            </div>
            <div style={styles.secDivider} />
            <div style={styles.secItem}>
              <div style={styles.rowLabel}>
                <div style={styles.securityRing}>80%</div>
                <div style={{ marginLeft: 8 }}>
                  <div style={styles.labelTitle}>Security Strength</div>
                  <div style={styles.labelSub}>Highly Protected. Enable 2FA to reach 100%.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Cards: Parent Controls + Notifications */}
        <div style={styles.miniGrid}>
          <div style={styles.miniCard}>
            <div style={styles.miniNotif} />
            <div style={styles.miniTitle}>Parent Controls</div>
            <div style={styles.miniSub}>Set study limits and monitor progress goals</div>
          </div>
          <div style={styles.miniCard}>
            <div style={{ ...styles.miniNotif, background: "#ff9500" }} />
            <div style={styles.miniTitle}>Notifications</div>
            <div style={styles.miniSub}>Manage alerts for deadlines and deadlines</div>
          </div>
        </div>

        {/* List Items */}
        <div style={styles.listCard}>
          {[
            { icon: "💳", label: "Subscription & Billing", meta: "" },
            { icon: "❓", label: "Help Center & FAQ", meta: "" },
            { icon: "🌐", label: "Language & Region", meta: "English (US)" },
          ].map((item, i, arr) => (
            <div key={item.label}>
              <div style={styles.listItem}>
                <span style={{ marginRight: 12, fontSize: 18 }}>{item.icon}</span>
                <span style={styles.listItemText}>{item.label}</span>
                {item.meta && <span style={styles.listMeta}>{item.meta}</span>}
                <span style={styles.chevron}>›</span>
              </div>
              {i < arr.length - 1 && <div style={styles.secDivider} />}
            </div>
          ))}
        </div>

        {/* Sign Out */}
        <button style={styles.signOutBtn}>Sign Out</button>
      </div>

      {/* Bottom Navigation */}
      <nav style={styles.bottomNav}>
        {navItems.map((item) => (
          <button
            key={item.id}
            style={styles.navItem(activeTab === item.id)}
            onClick={() => setActiveTab(item.id)}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            <span style={styles.navLabel(activeTab === item.id)}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default EduPathSettings;