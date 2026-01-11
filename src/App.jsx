import React from 'react';

const FeatureCard = ({ title, description, icon }) => (
  <div 
    style={styles.card}
    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)'}
    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#1e293b'}
  >
    <div style={styles.cardIcon}>{icon}</div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDescription}>{description}</p>
  </div>
);

export default function App() {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.logo}>VALSITE.</div>
        <button 
          style={styles.navBtn}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
        >
          Try Admin AI
        </button>
      </nav>

      <main style={styles.main}>
        {/* Hero Section */}
        <section style={styles.hero}>
          <h1 style={styles.title}>
            Stop <span style={{ color: '#64748b' }}>Reading.</span> <br />
            Start <span style={styles.textGradient}>Extracting.</span>
          </h1>
          <p style={styles.subtitle}>
            The 3-step framework used by executive admins to process 500+ emails daily. 
            Master the flow, then automate it.
          </p>
          <button style={styles.primaryBtn}>
            Learn the Framework
          </button>
        </section>

        {/* Framework Grid */}
        <section style={styles.grid}>
          <FeatureCard 
            icon="01"
            title="Scan for Intent"
            description="Ignore the fluff. Look for the 'Ask'. Is it an Action, Information, or a Confirmation? Categorize in < 2 seconds."
          />
          <FeatureCard 
            icon="02"
            title="The 2-Minute Rule"
            description="If the reply takes less than 120 seconds, do it now. If not, it moves to the high-context queue."
          />
          <FeatureCard 
            icon="03"
            title="Context Mapping"
            description="Identify deadlines and stakeholders immediately. Most student admins fail because they miss the 'Who'."
          />
        </section>

        {/* CTA Section */}
        <section style={styles.ctaBox}>
          <div style={styles.ctaContent}>
            <h2 style={styles.ctaTitle}>Too busy to follow the framework?</h2>
            <p style={styles.ctaSubtitle}>
              We built the <b>Student Admin Email Explainer AI</b> to apply these exact rules for you. 
              Upload your inbox, get a prioritized task list.
            </p>
            <button 
              style={styles.ctaBtn}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              Boost My Inbox for Free
            </button>
          </div>
          {/* Decorative Glow */}
          <div style={styles.glow} />
        </section>
      </main>
    </div>
  );
}

// --- Styles Object ---
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#020617',
    color: 'white',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    margin: 0,
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem 2rem',
    maxWidth: '80rem',
    margin: '0 auto',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '900',
    letterSpacing: '-0.05em',
    background: 'linear-gradient(to right, #60a5fa, #67e8f9)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  navBtn: {
    backgroundColor: 'white',
    color: 'black',
    padding: '0.5rem 1.25rem',
    borderRadius: '9999px',
    fontWeight: '500',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  main: {
    maxWidth: '80rem',
    margin: '0 auto',
    padding: '5rem 2rem',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '8rem',
  },
  title: {
    fontSize: 'clamp(3.5rem, 8vw, 6rem)', // Responsive font size
    fontWeight: '900',
    letterSpacing: '-0.02em',
    marginBottom: '1.5rem',
    lineHeight: '1.1',
  },
  textGradient: {
    background: 'linear-gradient(to right, #3b82f6, #93c5fd)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#94a3b8',
    maxWidth: '40rem',
    margin: '0 auto 2.5rem',
    lineHeight: '1.6',
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '0.75rem',
    fontWeight: 'bold',
    fontSize: '1.125rem',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.2)',
    transition: 'all 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginBottom: '10rem',
  },
  card: {
    padding: '1.5rem',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    border: '1px solid #1e293b',
    borderRadius: '1rem',
    transition: 'all 0.3s ease',
  },
  cardIcon: {
    color: '#60a5fa',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  cardDescription: {
    color: '#94a3b8',
    lineHeight: '1.625',
  },
  ctaBox: {
    backgroundColor: '#2563eb',
    borderRadius: '2rem',
    padding: '5rem 2rem',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  ctaContent: {
    position: 'relative',
    zIndex: 10,
  },
  ctaTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
  },
  ctaSubtitle: {
    color: '#dbeafe',
    fontSize: '1.25rem',
    maxWidth: '36rem',
    margin: '0 auto 2.5rem',
  },
  ctaBtn: {
    backgroundColor: 'black',
    color: 'white',
    padding: '1.25rem 2.5rem',
    borderRadius: '1rem',
    fontWeight: 'bold',
    fontSize: '1.25rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  glow: {
    position: 'absolute',
    top: '-6rem',
    right: '-6rem',
    width: '24rem',
    height: '24rem',
    backgroundColor: '#60a5fa',
    borderRadius: '50%',
    filter: 'blur(64px)',
    opacity: 0.5,
  },
};