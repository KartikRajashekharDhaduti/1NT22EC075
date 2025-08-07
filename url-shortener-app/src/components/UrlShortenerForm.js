import React, { useState } from 'react';
import { generateShortCode } from '../utils/generateShortCode';
import { logEvent } from '../middleware/logger';

const UrlShortenerForm = ({ addUrl }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [validity, setValidity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let code = customCode || generateShortCode();
    let expireIn = parseInt(validity) || 30;

    addUrl({
      originalUrl,
      code,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + expireIn * 60000),
      visits: 0,
    });

    logEvent('URL_CREATED', { originalUrl, code, validity: expireIn });
    setOriginalUrl('');
    setCustomCode('');
    setValidity('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="url"
        placeholder="Enter long URL"
        required
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
      />
      <input
        type="text"
        placeholder="Custom shortcode (optional)"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
      />
      <input
        type="number"
        placeholder="Validity (in minutes)"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />
      <button type="submit">Shorten URL</button>
    </form>
  );
};

export default UrlShortenerForm;