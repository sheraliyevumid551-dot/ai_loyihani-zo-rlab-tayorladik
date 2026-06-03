import React, { useEffect, useState } from "react";

export default function Path({ answers, onBack, onLogout, onNavigate }) {
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      minHeight: '100vh',
      background: '#f8f9fb',
      padding: 24,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      transform: exiting ? 'translateY(-6px) scale(0.995)' : 'none',
      opacity: exiting ? 0.7 : 1,
      transition: 'transform 420ms cubic-bezier(.2,.9,.2,1), opacity 420ms ease',
    }}>
      <div style={{ width: 820, maxWidth: '100%' }}>
        <div style={{
          background: '#fff', borderRadius: 12, padding: 20,
          boxShadow: '0 10px 30px rgba(2,6,23,0.06)',
          transform: entered ? 'none' : 'translateY(18px) scale(0.995)',
          opacity: entered ? 1 : 0,
          transition: 'all 480ms cubic-bezier(.2,.9,.2,1)'
        }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>Path Builder</h2>
          <p style={{ color: '#6b7280', marginTop: 8 }}>Let's draft a personalized path using AI — answer a few quick prompts to customize.</p>

          <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
            <div style={{ background: '#fbfbff', padding: 14, borderRadius: 10 }}>
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 8 }}>Target Role</label>
              <input placeholder="e.g. AI Engineer" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #eaeaf6' }} />
              <label style={{ display: 'block', fontWeight: 700, marginTop: 12, marginBottom: 8 }}>Top Strengths</label>
              <input placeholder="e.g. Python, Logic" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #eaeaf6' }} />
              <button
                style={{ marginTop: 14, background: 'linear-gradient(90deg,#7c3aed,#a855f7)', color: '#fff', padding: '10px 12px', borderRadius: 10, fontWeight: 700 }}
                onClick={() => {
                  setExiting(true);
                  setTimeout(() => {
                    if (typeof onNavigate === 'function') onNavigate('draft');
                  }, 420);
                }}
              >
                Generate Draft
              </button>
            </div>

            <aside style={{ background: '#fff', padding: 12, borderRadius: 10, boxShadow: '0 6px 18px rgba(16,24,40,0.04)' }}>
              <h4 style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>AI Tips</h4>
              <ul style={{ marginTop: 10, color: '#374151' }}>
                <li>Be specific about outcomes.</li>
                <li>Mention projects or measurable impact.</li>
                <li>Align tone with the target program.</li>
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
