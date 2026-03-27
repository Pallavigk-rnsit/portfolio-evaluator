const ScoreCard = ({ scores }) => {
  const categories = [
    { label: 'Activity', key: 'activity', icon: '⚡' },
    { label: 'Code Quality', key: 'codeQuality', icon: '💻' },
    { label: 'Diversity', key: 'diversity', icon: '🌍' },
    { label: 'Community', key: 'community', icon: '🌟' },
    { label: 'Hiring Ready', key: 'hiringReady', icon: '💼' },
  ];

  const getColor = (score) => {
    if (score >= 70) return '#2ecc71';
    if (score >= 40) return '#f39c12';
    return '#e74c3c';
  };

  return (
    <div style={styles.container}>
      {/* Overall Score */}
      <div style={styles.overallSection}>
        <div style={styles.ring}>
          <svg width="150" height="150" viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
            <circle
              cx="75" cy="75" r="60"
              fill="none"
              stroke={getColor(scores.overall)}
              strokeWidth="12"
              strokeDasharray={`${(scores.overall / 100) * 376} 376`}
              strokeLinecap="round"
              transform="rotate(-90 75 75)"
            />
          </svg>
          <div style={styles.overallScore}>
            <span style={{ ...styles.scoreNum, color: getColor(scores.overall) }}>
              {scores.overall}
            </span>
            <span style={styles.scoreLabel}>/ 100</span>
          </div>
        </div>
        <h3 style={styles.overallTitle}>Overall Score</h3>
      </div>

      {/* Category Scores */}
      <div style={styles.categories}>
        {categories.map((cat) => (
          <div key={cat.key} style={styles.catItem}>
            <div style={styles.catHeader}>
              <span>{cat.icon} {cat.label}</span>
              <span style={{ color: getColor(scores[cat.key]) }}>
                {scores[cat.key]}
              </span>
            </div>
            <div style={styles.barBg}>
              <div style={{
                ...styles.bar,
                width: `${scores[cat.key]}%`,
                background: getColor(scores[cat.key])
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
    display: 'flex',
    gap: '40px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  overallSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  ring: {
    position: 'relative',
    width: '150px',
    height: '150px',
  },
  overallScore: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  },
  scoreNum: {
    fontSize: '2rem',
    fontWeight: 'bold',
  },
  scoreLabel: {
    color: '#aaa',
    fontSize: '0.9rem',
  },
  overallTitle: {
    color: '#fff',
    marginTop: '10px',
    fontSize: '1rem',
  },
  categories: {
    flex: 1,
    minWidth: '280px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  catItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  catHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    color: '#fff',
    fontSize: '0.95rem',
  },
  barBg: {
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '4px',
    height: '8px',
  },
  bar: {
    height: '8px',
    borderRadius: '4px',
    transition: 'width 0.5s ease',
  }
};

export default ScoreCard;
