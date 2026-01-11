import React, {useRef} from 'react';
import EmailFrameworkTester from './EmailFrameworkTester';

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
  const frameworkRef = useRef(null);
  const ctaRef = useRef(null); // 1. Create the CTA Ref

  // 2. Define the scroll logic
  const scrollToCTA = () => {
    ctaRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={styles.container}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.logo}>Admin Killer</div>
        <button 
  style={{
    ...styles.navBtn,
    transition: 'background-color 0.2s ease' // Smooths the hover effect
  }}
  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e2e8f0'}
  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
  onClick={() => window.open('https://play.google.com/store/apps/details?id=com.optimech.adminkiller', '_blank', 'noopener,noreferrer')}
>
  Try Admin AI
</button>
      </nav>

      <main style={styles.main}>
        {/* Hero Section */}
        {/* Hero Section */}
<section style={styles.hero}>
  <div style={styles.urgencyBadge}>
    📧 Email from Financial Aid in your inbox. Due date: unclear. 😰
  </div>
  <h1 style={styles.title}>
    Stop <span style={{ color: '#ef4444' }}>Panicking</span> Over School Emails.<br />
    <span style={styles.textGradient}>Understand & Reply in 60 Seconds.</span>
  </h1>
  <p style={styles.subtitle}>
    The exact 3-step framework high-performing students use to decode admin emails, 
    extract what matters, and send the perfect reply—without second-guessing.
  </p>
  <button 
    style={styles.primaryBtn}
    onClick={() => frameworkRef.current.scrollIntoView({ behavior: 'smooth' })}
  >
    Show Me The Framework →
  </button>
  <p style={styles.hookSubtext}>
    ⚡ Free forever. No signup. Try it on your next email in 2 minutes.
  </p>
</section>


        {/* Framework Grid */}
        <section style={styles.grid}>
  <FeatureCard 
    icon="01"
    title="Translate the Email"
    description="Ignore the formal language. In one sentence, write what the school actually means. Example: 'They need my documents by Friday or my enrollment is delayed.'"
  />
  <FeatureCard 
    icon="02"
    title="Extract Your To-Do"
    description="What exactly do they want from YOU? A form, a payment, a reply, or just confirmation? Write the one action required."
  />
  <FeatureCard 
    icon="03"
    title="Draft the Reply"
    description="Reply in 3 parts: acknowledge, confirm what you'll do, ask anything unclear. This avoids mistakes and follow-up emails."
  />
</section>

{/* Social Proof */}
<section style={styles.socialProof}>
  <p style={styles.socialText}>
    "I've been using this for every financial aid email. Saved me from missing 2 deadlines already." 
    <span style={styles.studentTag}>— Sarah, NYU '26</span>
  </p>
  <p style={styles.socialText}>
    "My scholarship email was 800 words of legal jargon. This broke it down to: 'Sign the form by Tuesday.' Game changer."
    <span style={styles.studentTag}>— Marcus, UCLA '25</span>
  </p>
</section>

        <section ref={frameworkRef} style={styles.deepSection}>
  <h2 style={styles.deepTitle}>
    The Student Admin Email Framework
  </h2>

  <p style={styles.deepIntro}>
    This is the exact mental process high-performing students use to never miss deadlines,
    never misunderstand admin emails, and never send the wrong reply.
  </p>

  <div style={styles.deepGrid}>
    <div style={styles.deepCard}>
      <h3>1. Translate the Email</h3>
      <p>
        Schools write in legal and bureaucratic language. Your job is to rewrite it in plain English:
      </p>
      <p style={styles.example}>
        “We require submission of supporting documentation by 17 May” →  
        <b>“If I don’t upload my documents by Friday, my enrollment is delayed.”</b>
      </p>
    </div>

    <div style={styles.deepCard}>
      <h3>2. Extract Your Action</h3>
      <p>
        Every admin email wants one of four things:
      </p>
      <ul>
        <li>Submit something</li>
        <li>Pay something</li>
        <li>Confirm something</li>
        <li>Wait for something</li>
      </ul>
      <p>
        Write down which one it is. This prevents panic and missed steps.
      </p>
    </div>

    <div style={styles.deepCard}>
      <h3>3. Draft a Safe Reply</h3>
      <p>
        A safe student reply always has three parts:
      </p>
      <ul>
        <li>Acknowledge the email</li>
        <li>Confirm what you will do</li>
        <li>Ask if anything is unclear</li>
      </ul>
      <p style={styles.example}>
        “Thanks for the update. I’ll upload the documents by Friday. Please let me know if anything else is required.”
      </p>
    </div>
  </div>
</section>

<EmailFrameworkTester onCopyReply={scrollToCTA} />



        {/* CTA Section */}
        {/* CTA Section */}
<section ref={ctaRef} style={styles.ctaBox}>
  <div style={styles.ctaContent}>
    <h2 style={styles.ctaTitle}>Love the framework, but too busy to apply it?</h2>
    <p style={styles.ctaSubtitle}>
      The <b>Student Admin Email Explainer AI</b> runs this exact framework automatically. 
      Upload any email, get your translation + action + reply in seconds.
    </p>
    <div style={styles.ctaBenefits}>
      <span>✓ Works on phone</span>
      <span>✓ No email access needed</span>
      <span>✓ Free while we validate</span>
    </div>
    <button 
  style={styles.ctaBtn}
  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
  onClick={() => window.open('https://play.google.com/store/apps/details?id=com.optimech.adminkiller', '_blank', 'noopener,noreferrer')}
>
  Try the AI Version (Free) →
</button>
  </div>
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
  deepSection: {
  marginBottom: '10rem',
  padding: '4rem 2rem',
  backgroundColor: 'rgba(15, 23, 42, 0.6)',
  borderRadius: '2rem',
},

deepTitle: {
  fontSize: 'clamp(2rem, 5vw, 3rem)',
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: '1rem',
},

deepIntro: {
  textAlign: 'center',
  color: '#94a3b8',
  maxWidth: '40rem',
  margin: '0 auto 3rem',
  lineHeight: '1.6',
},

deepGrid: {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '2rem',
},

deepCard: {
  backgroundColor: '#020617',
  padding: '2rem',
  borderRadius: '1rem',
  border: '1px solid #1e293b',
},

example: {
  marginTop: '1rem',
  color: '#dbeafe',
},
urgencyBadge: {
  display: 'inline-block',
  backgroundColor: 'rgba(239, 68, 68, 0.1)',
  border: '1px solid rgba(239, 68, 68, 0.3)',
  color: '#fca5a5',
  padding: '0.75rem 1.5rem',
  borderRadius: '9999px',
  fontSize: '0.95rem',
  fontWeight: '500',
  marginBottom: '2rem',
},
hookSubtext: {
  color: '#64748b',
  fontSize: '0.95rem',
  marginTop: '1.5rem',
  fontStyle: 'italic',
},

ctaBenefits: {
  display: 'flex',
  gap: '2rem',
  justifyContent: 'center',
  flexWrap: 'wrap',
  color: '#dbeafe',
  fontSize: '0.95rem',
  marginBottom: '2rem',
},
};