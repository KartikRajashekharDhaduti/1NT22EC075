import React from 'react';

const UrlList = ({ urls, handleVisit }) => {
  return (
    <ul>
      {urls.map((url, index) => (
        <li key={index}>
          <div>
            <strong>Short:</strong> /{url.code}
            <br />
            <strong>Original:</strong> {url.originalUrl}
            <br />
            <strong>Expires:</strong> {new Date(url.expiresAt).toLocaleString()}
            <br />
            <button onClick={() => handleVisit(url.code)}>Visit</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default UrlList;