import React from 'react';
import ShortenResultCard from './components/ShortenResultCard';

function App() {
  // Dummy mapping data (simulate backend response)
  const mapping = {
    shortcode: "abc123",
    longUrl: "https://www.example.com/some/long/url/path",
    expiresAt: new Date(Date.now() + 86400000).toISOString() // 1 day later
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>URL Shortener</h1>
      <ShortenResultCard mapping={mapping} />
    </div>
  );
}

export default App;
