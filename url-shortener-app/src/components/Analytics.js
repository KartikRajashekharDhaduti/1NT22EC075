import React from 'react';

const Analytics = ({ urls }) => {
  return (
    <div>
      <h2>Analytics</h2>
      <ul>
        {urls.map((url, index) => (
          <li key={index}>
            <strong>/{url.code}</strong> - {url.visits} visit(s)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Analytics;