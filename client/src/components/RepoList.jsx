 const RepoList = ({ repos }) => {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>📁 Top Repositories</h3>
      <div style={styles.grid}>
        {repos.map((repo) => (
          
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            style={styles.card}
          >
            <div style={styles.repoName}>{repo.name}</div>
            <div style={styles.repoDesc}>
              {repo.description || 'No description provided'}
            </div>
            <div style={styles.repoMeta}>
              {repo.language && (
                <span style={styles.langPill}>{repo.language}</span>
              )}
              <span style={styles.stat}>⭐ {repo.stars}</span>
              <span style={styles.stat}>🍴 {repo.forks}</span>
            </div>
          </a>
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
  },
  title: {
    color: '#fff',
    marginBottom: '20px',
    fontSize: '1.3rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '16px',
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '12px',
    padding: '16px',
    textDecoration: 'none',
    border: '1px solid rgba(255,255,255,0.1)',
    display: 'block',
  },
  repoName: {
    color: '#667eea',
    fontWeight: 'bold',
    fontSize: '1rem',
    marginBottom: '8px',
  },
  repoDesc: {
    color: '#aaa',
    fontSize: '0.85rem',
    marginBottom: '12px',
    lineHeight: '1.4',
  },
  repoMeta: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  langPill: {
    background: 'rgba(102,126,234,0.2)',
    color: '#667eea',
    padding: '2px 10px',
    borderRadius: '12px',
    fontSize: '0.8rem',
  },
  stat: {
    color: '#aaa',
    fontSize: '0.85rem',
  }
};

export default RepoList;
