import React, { useState, forwardRef, useImperativeHandle } from 'react';
import Display from './Display';
import Button from './Button';
import { create, all } from 'mathjs';
import './Calculator.css';

const math = create(all);

const ScientificCalculator = forwardRef(({ addHistoryEntry, clearHistory }, ref) => {
  const [displayValue, setDisplayValue] = useState('0');
  const [lastOperation, setLastOperation] = useState(null);
  const [lastValue, setLastValue] = useState(null);

  const handleButtonClick = (value) => {
    if (value === 'AC') {
      setDisplayValue('0');
      clearHistory();
      setLastOperation(null);
      setLastValue(null);
    } else if (value === 'C') {
      if (displayValue.length === 1 || displayValue === 'Error') {
        setDisplayValue('0');
      } else {
        setDisplayValue(displayValue.slice(0, -1));
      }
    } else if (value === '=') {
      try {
        let result;
        if (lastOperation && lastValue) {
          result = math.evaluate(`${displayValue} ${lastOperation} ${lastValue}`).toString();
        } else {
          result = math.evaluate(displayValue).toString();
          const match = displayValue.match(/([+\-*/^])([^+\-*/^]+)$/);
          if (match) {
            setLastOperation(match[1]);
            setLastValue(match[2]);
          }
        }
        addHistoryEntry(`${displayValue} = ${result}`);
        setDisplayValue(result);
      } catch (error) {
        setDisplayValue('Error');
      }
    } else if (['sin', 'cos', 'tan', 'log', 'sqrt'].includes(value)) {
      try {
        const result = math.evaluate(`${value}(${displayValue})`).toString();
        addHistoryEntry(`${value}(${displayValue}) = ${result}`);
        setDisplayValue(result);
      } catch (error) {
        setDisplayValue('Error');
      }
    } else if (value === '10^x') {
      try {
        const result = math.evaluate(`10^${displayValue}`).toString();
        addHistoryEntry(`10^${displayValue} = ${result}`);
        setDisplayValue(result);
      } catch (error) {
        setDisplayValue('Error');
      }
    } else if (value === 'e') {
      setDisplayValue(math.e.toString());
    } else {
      setDisplayValue(displayValue === '0' ? value : displayValue + value);
    }
  };

  useImperativeHandle(ref, () => ({
    handleButtonClick,
  }));

  return (
    <div className="calculator scientific">
      <Display value={displayValue} />
      <div className="buttons">
        <Button value="sin" onClick={handleButtonClick} />
        <Button value="cos" onClick={handleButtonClick} />
        <Button value="tan" onClick={handleButtonClick} />
        <Button value="7" onClick={handleButtonClick} />
        <Button value="8" onClick={handleButtonClick} />
        <Button value="9" onClick={handleButtonClick} />

        <Button value="log" onClick={handleButtonClick} />
        <Button value="sqrt" onClick={handleButtonClick} />
        <Button value="^" onClick={handleButtonClick} />
        <Button value="4" onClick={handleButtonClick} />
        <Button value="5" onClick={handleButtonClick} />
        <Button value="6" onClick={handleButtonClick} />

        <Button value="10^x" onClick={handleButtonClick} />
        <Button value="e" onClick={handleButtonClick} />
        <Button value="(" onClick={handleButtonClick} />
        <Button value="1" onClick={handleButtonClick} />
        <Button value="2" onClick={handleButtonClick} />
        <Button value="3" onClick={handleButtonClick} />

        <Button value="AC" onClick={handleButtonClick} className="light-gray" />
        <Button value="C" onClick={handleButtonClick} className="light-gray" />
        <Button value=")" onClick={handleButtonClick} />
        <Button value="0" onClick={handleButtonClick} className="zero" />
        <Button value="." onClick={handleButtonClick} />

        <Button value="%" onClick={handleButtonClick} className="light-gray" />
        <Button value="/" onClick={handleButtonClick} className="operator" />
        <Button value="*" onClick={handleButtonClick} className="operator" />
        <Button value="-" onClick={handleButtonClick} className="operator" />
        <Button value="+" onClick={handleButtonClick} className="operator" />
        <Button value="=" onClick={handleButtonClick} className="operator" />
      </div>
    </div>
  );
});

export default ScientificCalculator;
