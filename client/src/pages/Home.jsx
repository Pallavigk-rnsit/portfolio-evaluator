import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';

const Home = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (username) => {
    if (!username.trim()) return;
    setLoading(true);
    navigate(`/report/${username.trim()}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>🚀 Developer Portfolio Evaluator</h1>
        <p style={styles.subtitle}>
          Enter any GitHub username and get a detailed score card instantly!
        </p>
        <SearchBar onSearch={handleSearch} loading={loading} />
        <div style={styles.features}>
          <div style={styles.feature}>⚡ Activity Score</div>
          <div style={styles.feature}>💻 Code Quality</div>
          <div style={styles.feature}>🌍 Diversity</div>
          <div style={styles.feature}>🌟 Community Impact</div>
          <div style={styles.feature}>💼 Hiring Readiness</div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  hero: {
    textAlign: 'center',
    maxWidth: '700px',
    width: '100%',
  },
  title: {
    fontSize: '2.8rem',
    color: '#fff',
    marginBottom: '16px',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#aaa',
    marginBottom: '40px',
  },
  features: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    justifyContent: 'center',
    marginTop: '40px',
  },
  feature: {
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '0.9rem',
  }
};

export default Home;
