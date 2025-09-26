import React from 'react';
import './HistoryDisplay.css';

const HistoryDisplay = ({ history }) => {
  return (
    <div className="history-display">
      <h3>History</h3>
      <ul>
        {history.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryDisplay;
