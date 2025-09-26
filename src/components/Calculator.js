import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';
import './Calculator.css';

const Calculator = ({ addHistoryEntry, clearHistory }) => {
  const [displayValue, setDisplayValue] = useState('0');

  const handleButtonClick = (value) => {
    if (value === 'AC') {
      setDisplayValue('0');
      clearHistory();
    } else if (value === 'C') {
      if (displayValue.length === 1 || displayValue === 'Error') {
        setDisplayValue('0');
      } else {
        setDisplayValue(displayValue.slice(0, -1));
      }
    } else if (value === '=') {
      try {
        const result = eval(displayValue).toString(); // eslint-disable-line no-eval
        addHistoryEntry(`${displayValue} = ${result}`);
        setDisplayValue(result);
      } catch (error) {
        setDisplayValue('Error');
      }
    } else {
      setDisplayValue(displayValue === '0' ? value : displayValue + value);
    }
  };

  return (
    <div className="calculator">
      <Display value={displayValue} />
      <div className="buttons">
        <Button value="C" onClick={handleButtonClick} className="light-gray" />
        <Button value="+/-" onClick={handleButtonClick} className="light-gray" />
        <Button value="%" onClick={handleButtonClick} className="light-gray" />
        <Button value="/" onClick={handleButtonClick} className="operator" />
        <Button value="7" onClick={handleButtonClick} />
        <Button value="8" onClick={handleButtonClick} />
        <Button value="9" onClick={handleButtonClick} />
        <Button value="*" onClick={handleButtonClick} className="operator" />
        <Button value="4" onClick={handleButtonClick} />
        <Button value="5" onClick={handleButtonClick} />
        <Button value="6" onClick={handleButtonClick} />
        <Button value="-" onClick={handleButtonClick} className="operator" />
        <Button value="1" onClick={handleButtonClick} />
        <Button value="2" onClick={handleButtonClick} />
        <Button value="3" onClick={handleButtonClick} />
        <Button value="+" onClick={handleButtonClick} className="operator" />
        <Button value="0" onClick={handleButtonClick} className="zero" />
        <Button value="." onClick={handleButtonClick} />
        <Button value="=" onClick={handleButtonClick} className="operator" />
      </div>
    </div>
  );
};

export default Calculator;