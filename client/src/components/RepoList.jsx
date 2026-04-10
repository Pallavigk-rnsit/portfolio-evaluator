const RepoList = ({ repos }) => {
  return (
    <div style={{background:'rgba(255,255,255,0.05)',borderRadius:'16px',padding:'24px',marginBottom:'24px'}}>
      <h3 style={{color:'#fff',marginBottom:'20px',fontSize:'1.3rem'}}>📁 Top Repositories</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))',gap:'16px'}}>
        {repos.map((repo) => (
          <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer"
            style={{background:'rgba(255,255,255,0.05)',borderRadius:'12px',padding:'16px',textDecoration:'none',border:'1px solid rgba(255,255,255,0.1)',display:'block'}}>
            <div style={{color:'#667eea',fontWeight:'bold',fontSize:'1rem',marginBottom:'8px'}}>{repo.name}</div>
            <div style={{color:'#aaa',fontSize:'0.85rem',marginBottom:'12px'}}>{repo.description || 'No description'}</div>
            <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
              {repo.language && <span style={{background:'rgba(102,126,234,0.2)',color:'#667eea',padding:'2px 10px',borderRadius:'12px',fontSize:'0.8rem'}}>{repo.language}</span>}
              <span style={{color:'#aaa',fontSize:'0.85rem'}}>⭐ {repo.stars}</span>
              <span style={{color:'#aaa',fontSize:'0.85rem'}}>🍴 {repo.forks}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RepoList;