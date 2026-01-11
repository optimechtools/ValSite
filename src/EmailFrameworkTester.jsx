import React, { useState } from 'react';

export default function EmailFrameworkTester() {
  const [email, setEmail] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyzeEmail = async () => {
    if (!email.trim()) return;
    setLoading(true);
    
    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // PASTE YOUR KEY HERE:
          "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          temperature: 0.1,
          stream: false,
          messages: [
            { 
              role: "system", 
              content: "You are a student admin email analyzer. Respond ONLY in valid JSON format." 
            },
            { 
              role: "user", 
              content: `Apply the framework to this email:
              
              Email:
              ${email}

              Respond in this JSON format:
              {
                "translation": "One sentence plain English",
                "action": "The specific action needed",
                "actionType": "Submit/Pay/Confirm/Wait",
                "reply": "The full drafted reply"
              }` 
            }
          ],
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();

      // Check for Groq-specific errors (like invalid model or key)
      if (data.error) {
        throw new Error(data.error.message);
      }

      // Groq uses OpenAI-style response nesting: choices[0].message.content
      const content = data.choices[0].message.content;
      const parsed = JSON.parse(content);
      
      setAnalysis(parsed);

    } catch (err) {
      console.error('Analysis error:', err);
      setAnalysis({
        translation: `Error: ${err.message}`,
        action: "Check your API key and model name.",
        actionType: "Error",
        reply: ""
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🧪 Test the Framework</h2>
        <p style={styles.subtitle}>
          Paste a confusing school email below. Watch the framework break it down in 60 seconds.
        </p>
      </div>

      <div style={styles.grid}>
        <div style={styles.inputSection}>
          <label style={styles.label}>Your Confusing Email</label>
          <textarea
            style={styles.textarea}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Dear Student,

We require submission of supporting documentation to the Office of the Registrar no later than 17 May 2025 to ensure timely processing of your enrollment verification..."
            rows={12}
          />
          <button 
            style={{
              ...styles.button,
              opacity: !email.trim() || loading ? 0.5 : 1,
              cursor: !email.trim() || loading ? 'not-allowed' : 'pointer'
            }}
            onClick={analyzeEmail}
            disabled={!email.trim() || loading}
          >
            {loading ? 'Analyzing...' : 'Apply Framework →'}
          </button>
        </div>

        {analysis && (
          <div style={styles.resultsSection}>
            <div style={styles.resultCard}>
              <div style={styles.stepBadge}>Step 1</div>
              <h3 style={styles.stepTitle}>Translation</h3>
              <p style={styles.translation}>{analysis.translation}</p>
            </div>

            <div style={styles.resultCard}>
              <div style={styles.stepBadge}>Step 2</div>
              <h3 style={styles.stepTitle}>Your Action</h3>
              <div style={styles.actionBadge}>{analysis.actionType}</div>
              <p style={styles.actionText}>{analysis.action}</p>
            </div>

            <div style={styles.resultCard}>
              <div style={styles.stepBadge}>Step 3</div>
              <h3 style={styles.stepTitle}>Safe Reply</h3>
              <div style={styles.replyBox}>
                <p style={styles.replyText}>{analysis.reply}</p>
                <button 
    style={styles.copyBtn}
    onClick={() => {
      // Copy to clipboard
      navigator.clipboard.writeText(analysis.reply);
      
      // Call the auto-scroll function passed from App.js
      if (onCopyReply) onCopyReply();
    }}
  >
    Copy Reply
  </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginBottom: '8rem',
    padding: '4rem 2rem',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: '2rem',
    border: '2px solid #1e293b',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  title: {
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#fff',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1.125rem',
    maxWidth: '36rem',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    alignItems: 'start',
  },
  inputSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  label: {
    color: '#e2e8f0',
    fontWeight: '600',
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  textarea: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#020617',
    border: '1px solid #334155',
    borderRadius: '0.75rem',
    color: '#e2e8f0',
    fontSize: '0.95rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    resize: 'vertical',
    lineHeight: '1.6',
  },
  button: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '0.75rem',
    fontWeight: 'bold',
    fontSize: '1rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
  },
  resultsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  resultCard: {
    backgroundColor: '#020617',
    padding: '1.5rem',
    borderRadius: '1rem',
    border: '1px solid #1e293b',
  },
  stepBadge: {
    display: 'inline-block',
    backgroundColor: '#1e293b',
    color: '#60a5fa',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
  },
  stepTitle: {
    color: '#e2e8f0',
    fontSize: '1.125rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
  },
  translation: {
    color: '#94a3b8',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    fontStyle: 'italic',
  },
  actionBadge: {
    display: 'inline-block',
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 'bold',
    marginBottom: '0.75rem',
  },
  actionText: {
    color: '#dbeafe',
    fontSize: '1rem',
    lineHeight: '1.6',
  },
  replyBox: {
    backgroundColor: '#0f172a',
    padding: '1rem',
    borderRadius: '0.5rem',
    border: '1px solid #334155',
  },
  replyText: {
    color: '#e2e8f0',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    marginBottom: '1rem',
    whiteSpace: 'pre-wrap',
  },
  copyBtn: {
    backgroundColor: '#1e293b',
    color: '#60a5fa',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
};