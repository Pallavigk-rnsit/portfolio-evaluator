import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProfile } from '../utils/api';
import ScoreCard from '../components/ScoreCard';
import RadarChart from '../components/RadarChart';
import RepoList from '../components/RepoList';

const Report = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadReport = async () => {
      try {
        setLoading(true);
        const res = await fetchProfile(username);
        setData(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Something went wrong!');
      } finally {
        setLoading(false);
      }
    };
    loadReport();
  }, [username]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };
  if (!data && !loading && !error) return null;
  if (loading) return (
    <div style={styles.center}>
      <div style={styles.loader}>⏳ Analyzing GitHub profile...</div>
      <p style={styles.loadingText}>This may take 10-15 seconds</p>
    </div>
  );

  if (error) return (
    <div style={styles.center}>
      <div style={styles.error}>❌ {error}</div>
      <button onClick={() => navigate('/')} style={styles.backBtn}>
        ← Go Back
      </button>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>← Back</button>
        <button onClick={copyLink} style={styles.shareBtn}>🔗 Copy Link</button>
      </div>

      {/* Profile */}
      <div style={styles.profile}>
        <img src={data.avatarUrl} alt={data.name} style={styles.avatar} />
        <div>
          <h2 style={styles.name}>{data.name || data.username}</h2>
          <p style={styles.bio}>{data.bio || 'No bio provided'}</p>
          <p style={styles.meta}>
            👥 {data.followers} followers &nbsp;|&nbsp;
            📁 {data.publicRepos} public repos
          </p>
        </div>
      </div>

      {/* Score Card */}
      <ScoreCard scores={data.scores} />

      {/* Radar Chart */}
      <RadarChart scores={data.scores} />

      {/* Language Distribution */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>🌍 Language Distribution</h3>
        <div style={styles.langGrid}>
          {data.languages.map((lang) => (
            <div key={lang.name} style={styles.langItem}>
              <div style={styles.langName}>{lang.name}</div>
              <div style={styles.langBarBg}>
                <div style={{
                  ...styles.langBar,
                  width: `${lang.percent}%`
                }} />
              </div>
              <div style={styles.langPercent}>{lang.percent}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Repo List */}
      <RepoList repos={data.topRepos} />
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    padding: '30px 20px',
    maxWidth: '900px',
    margin: '0 auto',
  },
  center: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loader: {
    color: '#fff',
    fontSize: '1.5rem',
  },
  loadingText: {
    color: '#aaa',
    marginTop: '10px',
  },
  error: {
    color: '#ff6b6b',
    fontSize: '1.3rem',
    marginBottom: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '30px',
  },
  backBtn: {
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  shareBtn: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  profile: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '3px solid #667eea',
  },
  name: {
    color: '#fff',
    fontSize: '1.8rem',
    margin: '0 0 8px 0',
  },
  bio: {
    color: '#aaa',
    margin: '0 0 8px 0',
  },
  meta: {
    color: '#667eea',
    margin: 0,
  },
  section: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
  },
  sectionTitle: {
    color: '#fff',
    marginBottom: '20px',
    fontSize: '1.3rem',
  },
  langGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  langItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  langName: {
    color: '#fff',
    width: '120px',
    fontSize: '0.9rem',
  },
  langBarBg: {
    flex: 1,
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '4px',
    height: '8px',
  },
  langBar: {
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    height: '8px',
    borderRadius: '4px',
  },
  langPercent: {
    color: '#aaa',
    width: '40px',
    fontSize: '0.9rem',
  }
};

export default Report; 
