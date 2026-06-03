import { useState } from "react";

const surveyData = {
  category: "Problem Solving",
  question: "Does your child enjoy solving complex puzzles or building intricate structures?",
  options: [
    { id: "yes", label: "Yes, frequently" },
    { id: "occasionally", label: "Occasionally" },
    { id: "not_really", label: "Not really" },
  ],
  aiInsight:
    "We're seeing strong patterns in spatial reasoning. Let's explore problem-solving preferences next.",
  progress: 65,
};

export default function Survey({ answers = {}, setAnswers, onLogout, onNext }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (id) => {
    setSelected(id);
    // persist the answer
    if (setAnswers) setAnswers({ ...answers, q1: id });
    // mark answered after a short delay for UX (do NOT navigate)
    setTimeout(() => {
      setAnswered(true);
    }, 250);
  };

  const handleArrowClick = (e, opt) => {
    // prevent the parent button click
    e.stopPropagation();
    // set selected and persist answer
    setSelected(opt.id);
    if (setAnswers) setAnswers({ ...answers, q1: opt.id });
    // mark answered but do NOT navigate here
    setTimeout(() => setAnswered(true), 200);
  };

  return (
    <div style={styles.appShell}>
      {/* Top Header */}
      <div style={styles.header}>
        <div style={styles.logo}>
          <span style={styles.logoIcon}>✦</span>
          <span style={styles.logoText}>EduPath AI</span>
        </div>
        <div style={styles.headerActions}>
          <span style={styles.bellIcon}>🔔</span>
          <div style={styles.avatar}>A</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {/* Progress Section */}
        <div style={styles.progressSection}>
          <p style={styles.cognitiveLabel}>COGNITIVE ANALYSIS</p>
          <div style={styles.progressRow}>
            <h2 style={styles.testTitle}>Interests Test</h2>
            <span style={styles.progressPercent}>{surveyData.progress}% Complete</span>
          </div>
          <div style={styles.progressBarBg}>
            <div
              style={{
                ...styles.progressBarFill,
                width: `${surveyData.progress}%`,
              }}
            />
          </div>
        </div>

        {/* AI Insight Card */}
        <div style={styles.insightCard}>
          <div style={styles.insightIconWrap}>
            <span style={styles.insightIcon}>✦</span>
          </div>
          <p style={styles.insightText}>"{surveyData.aiInsight}"</p>
        </div>

        {/* Question Card */}
        <div style={styles.questionCard}>
          {/* Category Badge */}
          <div style={styles.categoryRow}>
            <div style={styles.categoryDot} />
            <span style={styles.categoryLabel}>{surveyData.category}</span>
            <div style={styles.bookmarkBtn}>
              <svg width="18" height="18" fill="none" stroke="#c9c9d3" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
              </svg>
            </div>
          </div>

          {/* Question */}
          <h3 style={styles.question}>{surveyData.question}</h3>

          {/* Options */}
          <div style={styles.optionsList}>
            {surveyData.options.map((opt) => (
              <button
                key={opt.id}
                style={{
                  ...styles.optionBtn,
                  ...(selected === opt.id ? styles.optionBtnSelected : {}),
                }}
                onClick={() => handleSelect(opt.id)}
              >
                <div
                  style={{
                    ...styles.optionRadio,
                    ...(selected === opt.id ? styles.optionRadioSelected : {}),
                  }}
                >
                  {selected === opt.id && <div style={styles.optionRadioInner} />}
                </div>
                <span
                  style={{
                    ...styles.optionLabel,
                    ...(selected === opt.id ? styles.optionLabelSelected : {}),
                  }}
                >
                  {opt.label}
                </span>
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke={selected === opt.id ? "#7c3aed" : "#c0c0cc"}
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  style={{ marginLeft: "auto", flexShrink: 0, cursor: 'pointer' }}
                  onClick={(e) => handleArrowClick(e, opt)}
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={styles.bottomNav}>
        {[
          { icon: "🏠", label: "Home", active: false },
          { icon: "🗺️", label: "Roadmap", active: true },
          { icon: "🤖", label: "AI Chat", active: false },
          { icon: "✦", label: "Insights", active: false },
          { icon: "⚙️", label: "Settings", active: false },
        ].map((item) => (
          <button
            key={item.label}
            style={styles.navItem}
            onClick={item.label === 'Insights' ? () => onNext && onNext() : undefined}
          >
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span
              style={{
                ...styles.navLabel,
                color: item.active ? "#7c3aed" : "#9b9bab",
                fontWeight: item.active ? 600 : 400,
              }}
            >
              {item.label}
            </span>
            {item.active && <div style={styles.navActiveBar} />}
          </button>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        button {
          cursor: pointer;
          border: none;
          background: none;
          font-family: 'DM Sans', sans-serif;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .option-btn {
          animation: slideUp 0.35s ease forwards;
        }
      `}</style>
    </div>
  );
}

const styles = {
  appShell: {
    fontFamily: "'DM Sans', sans-serif",
    backgroundColor: "#f4f4f8",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    maxWidth: 430,
    margin: "0 auto",
    position: "relative",
  },

  // Header
  header: {
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 20px",
    borderBottom: "1px solid #ececf1",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  logoIcon: {
    fontSize: 18,
    color: "#7c3aed",
  },
  logoText: {
    fontSize: 16,
    fontWeight: 700,
    color: "#1a1a2e",
    letterSpacing: "-0.3px",
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  bellIcon: {
    fontSize: 18,
    cursor: "pointer",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #7c3aed, #db2777)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 13,
    fontWeight: 700,
  },

  // Main
  main: {
    flex: 1,
    padding: "24px 16px 16px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    overflowY: "auto",
  },

  // Progress
  progressSection: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: "16px 18px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  cognitiveLabel: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.12em",
    color: "#9b9bab",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  progressRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  testTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: "#1a1a2e",
    letterSpacing: "-0.4px",
  },
  progressPercent: {
    fontSize: 12,
    color: "#9b9bab",
    fontWeight: 500,
  },
  progressBarBg: {
    height: 5,
    borderRadius: 99,
    backgroundColor: "#ececf5",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 99,
    background: "linear-gradient(90deg, #7c3aed, #a855f7)",
    transition: "width 0.6s ease",
  },

  // Insight Card
  insightCard: {
    backgroundColor: "#faf5ff",
    border: "1px solid #e9d5ff",
    borderRadius: 14,
    padding: "14px 16px",
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
  },
  insightIconWrap: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 1,
  },
  insightIcon: {
    fontSize: 12,
    color: "#fff",
  },
  insightText: {
    fontSize: 13.5,
    color: "#5b21b6",
    lineHeight: 1.55,
    fontStyle: "italic",
    fontWeight: 400,
  },

  // Question Card
  questionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: "20px 18px 24px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  categoryRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    marginBottom: 14,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    backgroundColor: "#7c3aed",
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: "#9b9bab",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    flex: 1,
  },
  bookmarkBtn: {
    cursor: "pointer",
    padding: 2,
  },
  question: {
    fontSize: 18,
    fontWeight: 700,
    color: "#1a1a2e",
    lineHeight: 1.45,
    marginBottom: 22,
    letterSpacing: "-0.3px",
  },

  // Options
  optionsList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  optionBtn: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "14px 16px",
    borderRadius: 14,
    border: "1.5px solid #ececf1",
    backgroundColor: "#fafafa",
    textAlign: "left",
    transition: "all 0.2s ease",
    width: "100%",
  },
  optionBtnSelected: {
    border: "1.5px solid #7c3aed",
    backgroundColor: "#faf5ff",
    boxShadow: "0 0 0 3px rgba(124,58,237,0.08)",
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    border: "2px solid #d1d1e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "border-color 0.2s",
  },
  optionRadioSelected: {
    border: "2px solid #7c3aed",
  },
  optionRadioInner: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    backgroundColor: "#7c3aed",
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: 500,
    color: "#3a3a4c",
    flex: 1,
  },
  optionLabelSelected: {
    color: "#5b21b6",
    fontWeight: 600,
  },

  // Bottom Nav
  bottomNav: {
    backgroundColor: "#ffffff",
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
    cursor: "pointer",
    background: "none",
    border: "none",
  },
  navLabel: {
    fontSize: 10.5,
    letterSpacing: "0.01em",
  },
  navActiveBar: {
    position: "absolute",
    top: -8,
    width: 24,
    height: 3,
    borderRadius: "0 0 4px 4px",
    background: "linear-gradient(90deg, #7c3aed, #a855f7)",
  },
};