
import { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(username);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={styles.input}
        disabled={loading}
      />
      <button type="submit" style={styles.button} disabled={loading}>
        {loading ? '🔍 Searching...' : '🔍 Analyze'}
      </button>
    </form>
  );
};

const styles = {
  form: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  input: {
    padding: '14px 20px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '2px solid #444',
    background: '#1a1a2e',
    color: '#fff',
    width: '320px',
    outline: 'none',
  },
  button: {
    padding: '14px 28px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: 'none',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default SearchBar;