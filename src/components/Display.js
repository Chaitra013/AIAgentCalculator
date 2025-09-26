import React from 'react';

const Display = ({ value }) => {
  const getFontSize = () => {
    if (value.length > 10) {
      return '1.5em';
    }
    if (value.length > 5) {
      return '2em';
    }
    return '2.5em';
  };

  return (
    <div className="display" style={{ fontSize: getFontSize() }}>
      {value}
    </div>
  );
};

export default Display;
