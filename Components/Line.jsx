import React, { useEffect, useState } from "react";

export default function Line({ answers, onBack, onLogout, onNavigate }) {
	const [entered, setEntered] = useState(false);
	const [exiting, setExiting] = useState(false);

	useEffect(() => {
		const t = setTimeout(() => setEntered(true), 80);
		return () => clearTimeout(t);
	}, []);
	const stats = [
		{ label: "Critical Thinking", score: "A+" },
		{ label: "Mathematics", score: "A" },
		{ label: "Collaboration", score: "B+" },
	];

	const recommended = [
		{ title: "Ethics in Automation", tag: "Preview" },
		{ title: "Bio-Robotics Fundamentals", tag: "Preview" },
		{ title: "Advanced Fractal Theory", tag: "Preview" },
	];

	return (
		<div style={{
			...styles.page,
			transform: exiting ? 'translateY(-6px) scale(0.995)' : 'none',
			opacity: exiting ? 0.72 : 1,
			transition: 'transform 420ms cubic-bezier(.2,.9,.2,1), opacity 420ms ease',
		}}>
			<header style={styles.header}>
				<div style={styles.brand}>
					<div style={styles.logo}>EduPath AI</div>
					<div style={styles.welcome}>Welcome back, Sarah</div>
					<div style={styles.sub}>Leo is making exceptional progress in computational logic today.</div>
				</div>
				<div style={styles.headerRight}>
					<button style={styles.iconBtn}>🔔</button>
					<div style={styles.avatar}>S</div>
				</div>
			</header>

			<main style={styles.container}>
				<section style={styles.leftCol}>
					<div style={{...styles.card, ...(entered ? {} : { transform: 'translateY(18px) scale(0.995)', opacity: 0, transition: 'all 420ms cubic-bezier(.2,.9,.2,1)' })}}>
						<h4 style={styles.cardTitle}>Performance Pulse</h4>
						<div style={styles.pulseChart}>
							<div style={{...styles.bar, height: 36, opacity:0.25}} />
							<div style={{...styles.bar, height: 48, opacity:0.4}} />
							<div style={{...styles.bar, height: 72, opacity:0.6}} />
							<div style={{...styles.bar, height: 96, background: 'linear-gradient(180deg,#7c3aed,#a855f7)'}} />
						</div>

						<div style={styles.statRow}>
							{stats.map((s) => (
								<div key={s.label} style={styles.statItem}>
									<div style={styles.statLabel}>{s.label}</div>
									<div style={styles.statValue}>{s.score}</div>
								</div>
							))}
						</div>
					</div>

					  <div style={{...styles.card, marginTop: 16, ...(entered ? {} : { transform: 'translateY(18px) scale(0.995)', opacity: 0, transition: 'all 420ms cubic-bezier(.2,.9,.2,1) 60ms' })}}>
						<div style={styles.rowBetween}>
							<h4 style={styles.cardTitleSmall}>Growth Timeline</h4>
							<a style={styles.link}>View full history →</a>
						</div>
						<ul style={styles.timeline}>
							<li><strong>14:20</strong> — Leo analyzed Big O notation for 3 complex algorithms.</li>
							<li><strong>OCT 24</strong> — Creative Collaboration Milestone unlocked.</li>
						</ul>
					</div>

					  <div style={{...styles.card, marginTop: 16, ...(entered ? {} : { transform: 'translateY(18px) scale(0.995)', opacity: 0, transition: 'all 420ms cubic-bezier(.2,.9,.2,1) 120ms' })}}>
						<h4 style={styles.cardTitle}>Recommended for Leo</h4>
						<div style={styles.recoRow}>
							{recommended.map((r) => (
								<div key={r.title} style={styles.recoCard}>
									<div style={styles.recoImage} />
									<div style={styles.recoTitle}>{r.title}</div>
									<div style={styles.recoTag}>{r.tag}</div>
								</div>
							))}
						</div>
					</div>
				</section>

				<aside style={styles.rightCol}>
					  <div style={{...styles.heroCard, ...(entered ? {} : { transform: 'translateY(16px) scale(0.995)', opacity: 0, transition: 'all 420ms cubic-bezier(.2,.9,.2,1) 60ms' })}}>
						<h3 style={{margin:0}}>AI Insight: Advanced Logic Course</h3>
						<p style={{color:'#6b7280'}}>Based on Leo's work in Python, he is ready for Algorithmic Thinking I.</p>
						<button
							style={styles.cta}
							onClick={() => {
								setExiting(true);
								setTimeout(() => {
									if (typeof onNavigate === 'function') onNavigate('path');
								}, 420);
							}}
						>
							Unlock Path →
						</button>
					</div>

					  <div style={{...styles.card, marginTop:16, ...(entered ? {} : { transform: 'translateY(16px) scale(0.995)', opacity: 0, transition: 'all 420ms cubic-bezier(.2,.9,.2,1) 120ms' })}}>
						<h4 style={styles.cardTitleSmall}>Quick Metrics</h4>
						<div style={styles.metricsRow}>
							<div style={styles.metric}><div style={styles.metricNum}>92</div><div style={styles.metricLabel}>Learning Streak</div></div>
							<div style={styles.metric}><div style={styles.metricNum}>Top 5%</div><div style={styles.metricLabel}>Peer Rank</div></div>
						</div>
					</div>
				</aside>
			</main>
		</div>
	);
}

const styles = {
	page: { fontFamily: "'Inter', sans-serif", background: '#f8f9fb', minHeight: '100vh', padding: 20 },
	header: { display: 'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 18 },
	brand: { display:'flex', flexDirection:'column' },
	logo: { fontWeight: 800, color: '#111827', fontSize: 18 },
	welcome: { fontSize: 16, marginTop:6 },
	sub: { color: '#6b7280', fontSize: 13, marginTop:4 },
	headerRight: { display:'flex', alignItems:'center', gap:12 },
	iconBtn: { background:'#fff', borderRadius:8, padding:8, boxShadow:'0 1px 3px rgba(0,0,0,0.06)' },
	avatar: { width:36, height:36, borderRadius:18, background:'linear-gradient(135deg,#7c3aed,#a855f7)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700 },
	container: { display:'flex', gap:20, alignItems:'flex-start' },
	leftCol: { flex:1 },
	rightCol: { width:340 },
	card: { background:'#fff', borderRadius:12, padding:16, boxShadow:'0 6px 18px rgba(16,24,40,0.04)' },
	cardTitle: { fontSize:14, fontWeight:700, marginBottom:12 },
	cardTitleSmall: { fontSize:13, fontWeight:700, marginBottom:8 },
	pulseChart: { display:'flex', gap:10, alignItems:'end', height:110, padding:'12px 0' },
	bar: { width:34, borderRadius:12, background:'#ede9f8' },
	statRow: { display:'flex', gap:24, marginTop:12 },
	statItem: { display:'flex', flexDirection:'column' },
	statLabel: { fontSize:12, color:'#9b9bab' },
	statValue: { fontSize:16, fontWeight:800, color:'#111827' },
	rowBetween: { display:'flex', justifyContent:'space-between', alignItems:'center' },
	link: { color:'#7c3aed', cursor:'pointer', fontSize:13 },
	timeline: { marginTop:12, listStyle:'none', padding:0, color:'#374151', fontSize:13, display:'flex', flexDirection:'column', gap:8 },
	recoRow: { display:'flex', gap:12, marginTop:8 },
	recoCard: { background:'#fafafa', borderRadius:10, padding:12, width:140, display:'flex', flexDirection:'column', gap:8 },
	recoImage: { height:64, background:'linear-gradient(135deg,#7c3aed,#a855f7)', borderRadius:8 },
	recoTitle: { fontWeight:700, fontSize:13 },
	recoTag: { color:'#6b7280', fontSize:12 },
	heroCard: { background:'linear-gradient(180deg,#eef2ff,#fff)', borderRadius:12, padding:18, boxShadow:'0 8px 26px rgba(99,102,241,0.06)' },
	cta: { marginTop:12, background:'#111827', color:'#fff', padding:'10px 12px', borderRadius:10, fontWeight:700, cursor:'pointer' },
	metricsRow: { display:'flex', gap:12, marginTop:8 },
	metric: { background:'#fff', borderRadius:10, padding:10, minWidth:120, textAlign:'center', boxShadow:'0 6px 18px rgba(16,24,40,0.04)' },
	metricNum: { fontSize:18, fontWeight:800 },
	metricLabel: { fontSize:12, color:'#6b7280' },
};

//salom jinnivoy