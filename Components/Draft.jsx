import React, { useEffect, useState } from "react";

export default function Draft({ answers, onBack, onLogout, onNavigate }) {
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, who: 'ai', text: "Hello Alex! Based on your inputs I've drafted a starting personal statement. Want me to expand the paragraph about your robotics project?" },
    { id: 2, who: 'user', text: "Yes, please! Make it align with research achievements and teamwork." },
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 80);
    return () => clearTimeout(t);
  }, []);

  function send() {
    if (!input.trim()) return;
    // If there's text, navigate to settings with an exit transform
    if (typeof onNavigate === 'function') {
      setExiting(true);
      setTimeout(() => onNavigate('settings'), 420);
      return;
    }
    setMessages((m) => [...m, { id: Date.now(), who: 'user', text: input }]);
    setInput('');
    // simple simulated AI reply
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now() + 1, who: 'ai', text: 'Got it — expanding the paragraph to highlight research methods and team impact.' }]);
    }, 700);
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", minHeight: '100vh', background: '#fff', display: 'flex', flexDirection: 'column',
      transform: exiting ? 'translateY(-6px) scale(0.995)' : 'none',
      opacity: exiting ? 0.7 : 1,
      transition: 'transform 420ms cubic-bezier(.2,.9,.2,1), opacity 420ms ease',
    }}>
      <div style={{ maxWidth: 920, margin: '18px auto', width: '100%', padding: 18 }}>
        <div style={{
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 12px 40px rgba(2,6,23,0.06)',
          transform: entered ? 'none' : 'translateY(18px) scale(0.994)',
          opacity: entered ? 1 : 0,
          transition: 'all 420ms cubic-bezier(.2,.9,.2,1)'
        }}>

          <header style={{ background: '#f8fafc', padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: '#0f172a' }}>How can I guide your career today?</h3>
              <div style={{ fontSize: 13, color: '#6b7280', marginTop: 6 }}>I've analyzed your recent skill assessments. Ready to build your roadmap.</div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <button onClick={onLogout} style={{ background: '#fff', borderRadius: 999, padding: 8 }}>🔔</button>
              <div style={{ width:36, height:36, borderRadius:18, background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>A</div>
            </div>
          </header>

          <main style={{ padding: 20, minHeight: 420, background: '#fff' }}>
            <div style={{ display: 'flex', gap: 18 }}>
              <div style={{ flex: 1 }}>
                <div style={{ background: '#fbfbff', padding: 14, borderRadius: 12 }}>
                  {messages.map((m) => (
                    <div key={m.id} style={{ display: 'flex', marginBottom: 12, justifyContent: m.who === 'ai' ? 'flex-start' : 'flex-end' }}>
                      {m.who === 'ai' && <div style={{ width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#eef2ff,#f3eeff)', marginRight: 10 }}>🤖</div>}
                      <div style={{ maxWidth: 560 }}>
                        <div style={{
                          display: 'inline-block',
                          background: m.who === 'ai' ? 'linear-gradient(90deg,#eef2ff,#f8f0ff)' : '#7c3aed',
                          color: m.who === 'ai' ? '#0f172a' : '#fff',
                          padding: '12px 14px', borderRadius: 12, borderTopLeftRadius: m.who === 'ai' ? 4 : 12, borderTopRightRadius: m.who === 'ai' ? 12 : 4,
                        }}>{m.text}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display:'flex', gap:10, marginTop:12 }}>
                  <button style={{ background:'#fff', border:'1px solid #eef0fb', padding:'8px 12px', borderRadius:999 }}>Best courses for Python?</button>
                  <button style={{ background:'#fff', border:'1px solid #eef0fb', padding:'8px 12px', borderRadius:999 }}>Career prospects in Quant</button>
                  <button style={{ background:'#fff', border:'1px solid #eef0fb', padding:'8px 12px', borderRadius:999 }}>View my Roadmap</button>
                </div>
              </div>

              <aside style={{ width: 280 }}>
                <div style={{ background:'#fff', padding:12, borderRadius:10, boxShadow:'0 6px 18px rgba(16,24,40,0.04)' }}>
                  <h4 style={{ margin:0, fontSize:13, fontWeight:800 }}>AI Insight</h4>
                  <p style={{ marginTop:8, color:'#6b7280' }}>Based on your interests in Python, this path emphasizes algorithmic thinking and reproducible research.</p>
                  <button style={{ marginTop:12, background:'linear-gradient(90deg,#7c3aed,#a855f7)', color:'#fff', padding:'8px 12px', borderRadius:8, fontWeight:700 }}>Unlock Path</button>
                </div>
              </aside>
            </div>
          </main>

          <footer style={{ padding: 14, borderTop: '1px solid #f1f1f6', display: 'flex', alignItems: 'center', gap: 12 }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask EduPath anything..." style={{ flex: 1, padding: '12px 14px', borderRadius: 999, border: '1px solid #eef0fb' }} />
            <button onClick={send} style={{ background:'linear-gradient(90deg,#7c3aed,#a855f7)', color:'#fff', borderRadius:999, padding:'10px 12px' }}>→</button>
          </footer>

        </div>

        {/* Bottom nav similar to screenshot */}
        <nav style={{ marginTop: 18, background:'#fff', borderRadius:12, boxShadow:'0 6px 18px rgba(16,24,40,0.04)', padding:'8px 14px', display:'flex', justifyContent:'space-around' }}>
          <button style={{ background:'none', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span>🏠</span>
            <span style={{ fontSize:11 }}>Home</span>
          </button>
          <button style={{ background:'none', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span>🗺️</span>
            <span style={{ fontSize:11 }}>Roadmap</span>
          </button>
          <button style={{ background:'none', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:6, color:'#7c3aed', fontWeight:700 }}>
            <span>🤖</span>
            <span style={{ fontSize:11 }}>AI Chat</span>
          </button>
          <button style={{ background:'none', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span>💡</span>
            <span style={{ fontSize:11 }}>Insights</span>
          </button>
          <button style={{ background:'none', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
            <span>⚙️</span>
            <span style={{ fontSize:11 }}>Settings</span>
          </button>
        </nav>

      </div>
    </div>
  );
}
