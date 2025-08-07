import React, { useState } from 'react';
import UrlShortenerForm from './components/UrlShortenerForm';
import UrlList from './components/UrlList';
import Analytics from './components/Analytics';
import { logEvent } from './middleware/logger';

function App() {
  const [urls, setUrls] = useState([]);

  const addUrl = (newUrl) => {
    const exists = urls.find((url) => url.code === newUrl.code);
    if (exists) {
      alert('Custom shortcode already exists!');
      return;
    }
    setUrls([...urls, newUrl]);
  };

  const handleVisit = (code) => {
    setUrls((prevUrls) =>
      prevUrls.map((url) =>
        url.code === code ? { ...url, visits: url.visits + 1 } : url
      )
    );
    logEvent('URL_VISITED', { code });
  };

  return (
    <div className="App">
      <h1>URL Shortener</h1>
      <UrlShortenerForm addUrl={addUrl} />
      <UrlList urls={urls} handleVisit={handleVisit} />
      <Analytics urls={urls} />
    </div>
  );
}

export default App;