import React, { useState, forwardRef, useImperativeHandle } from 'react';
import Display from './Display';
import Button from './Button';
import './Calculator.css';

const ProgrammerCalculator = forwardRef(({ addHistoryEntry, clearHistory }, ref) => {
  const [displayValue, setDisplayValue] = useState('0');
  const [base, setBase] = useState('DEC'); // DEC, HEX, OCT, BIN
  const [wordSize, setWordSize] = useState('QWORD'); // BYTE, WORD, DWORD, QWORD
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [lastOperation, setLastOperation] = useState(null);
  const [lastValue, setLastValue] = useState(null);

  const handleButtonClick = (value) => {
    if (value === 'AC') {
      setDisplayValue('0');
      clearHistory();
      setPreviousValue(null);
      setOperation(null);
      setLastOperation(null);
      setLastValue(null);
    } else if (value === 'C') {
      if (displayValue.length === 1 || displayValue === 'Error') {
        setDisplayValue('0');
      } else {
        setDisplayValue(displayValue.slice(0, -1));
      }
    } else if (value === '=') {
      if (previousValue !== null && operation !== null) {
        try {
          const result = evaluateProgrammerExpression(previousValue, displayValue, operation, base);
          addHistoryEntry(`${previousValue} ${operation} ${displayValue} = ${result}`);
          setDisplayValue(result);
          setPreviousValue(null);
          setOperation(null);
          setLastOperation(operation);
          setLastValue(displayValue);
        } catch (error) {
          setDisplayValue('Error');
        }
      } else if (lastOperation && lastValue) {
        try {
          const result = evaluateProgrammerExpression(displayValue, lastValue, lastOperation, base);
          addHistoryEntry(`${displayValue} ${lastOperation} ${lastValue} = ${result}`);
          setDisplayValue(result);
        } catch (error) {
          setDisplayValue('Error');
        }
      }
    } else if (['DEC', 'HEX', 'OCT', 'BIN'].includes(value)) {
      const newBase = value;
      const convertedValue = convertBase(displayValue, base, newBase);
      setBase(newBase);
      setDisplayValue(convertedValue);
    } else if (['BYTE', 'WORD', 'DWORD', 'QWORD'].includes(value)) {
      setWordSize(value);
    } else if (['AND', 'OR', 'XOR', 'LSH', 'RSH'].includes(value)) {
      setPreviousValue(displayValue);
      setOperation(value);
      setDisplayValue('0');
    } else if (value === 'NOT') {
      try {
        const decimalValue = parseInt(displayValue, getBaseNumber(base));
        const result = (~decimalValue).toString(getBaseNumber(base));
        addHistoryEntry(`NOT ${displayValue} = ${result}`);
        setDisplayValue(result.toUpperCase());
      } catch (error) {
        setDisplayValue('Error');
      }
    } else {
      setDisplayValue(displayValue === '0' ? value : displayValue + value);
    }
  };

  useImperativeHandle(ref, () => ({
    handleButtonClick,
  }));

  const getBaseNumber = (base) => {
    const baseMap = { 'HEX': 16, 'DEC': 10, 'OCT': 8, 'BIN': 2 };
    return baseMap[base];
  };

  const convertBase = (num, fromBase, toBase) => {
    const decimalValue = parseInt(num, getBaseNumber(fromBase));
    return decimalValue.toString(getBaseNumber(toBase)).toUpperCase();
  };

  const evaluateProgrammerExpression = (left, right, op, currentBase) => {
    const baseNum = getBaseNumber(currentBase);
    const leftNum = parseInt(left, baseNum);
    const rightNum = parseInt(right, baseNum);

    let result;
    switch (op) {
      case 'AND':
        result = leftNum & rightNum;
        break;
      case 'OR':
        result = leftNum | rightNum;
        break;
      case 'XOR':
        result = leftNum ^ rightNum;
        break;
      case 'LSH':
        result = leftNum << rightNum;
        break;
      case 'RSH':
        result = leftNum >> rightNum;
        break;
      default:
        return 'Error';
    }
    return result.toString(baseNum).toUpperCase();
  };

  return (
    <div className="calculator programmer">
      <Display value={displayValue} />
      <div className="buttons">
        {/* Row 1 */}
        <Button value="QWORD" onClick={handleButtonClick} />
        <Button value="DWORD" onClick={handleButtonClick} />
        <Button value="WORD" onClick={handleButtonClick} />
        <Button value="BYTE" onClick={handleButtonClick} />
        <Button value="AC" onClick={handleButtonClick} className="light-gray" />
        <Button value="C" onClick={handleButtonClick} className="light-gray" />

        {/* Row 2 */}
        <Button value="HEX" onClick={handleButtonClick} />
        <Button value="DEC" onClick={handleButtonClick} />
        <Button value="OCT" onClick={handleButtonClick} />
        <Button value="BIN" onClick={handleButtonClick} />
        <Button value="LSH" onClick={handleButtonClick} />
        <Button value="RSH" onClick={handleButtonClick} />

        {/* Row 3 */}
        <Button value="7" onClick={handleButtonClick} />
        <Button value="8" onClick={handleButtonClick} />
        <Button value="9" onClick={handleButtonClick} />
        <Button value="AND" onClick={handleButtonClick} />
        <Button value="OR" onClick={handleButtonClick} />
        <Button value="XOR" onClick={handleButtonClick} />

        {/* Row 4 */}
        <Button value="4" onClick={handleButtonClick} />
        <Button value="5" onClick={handleButtonClick} />
        <Button value="6" onClick={handleButtonClick} />
        <Button value="NOT" onClick={handleButtonClick} />
        <Button value="*" onClick={handleButtonClick} className="operator" />
        <Button value="/" onClick={handleButtonClick} className="operator" />

        {/* Row 5 */}
        <Button value="1" onClick={handleButtonClick} />
        <Button value="2" onClick={handleButtonClick} />
        <Button value="3" onClick={handleButtonClick} />
        <Button value="+" onClick={handleButtonClick} className="operator" />
        <Button value="-" onClick={handleButtonClick} className="operator" />
        <Button value="=" onClick={handleButtonClick} className="operator" />

        {/* Row 6 */}
        <Button value="0" onClick={handleButtonClick} className="zero" />
        <Button value="." onClick={handleButtonClick} />
      </div>
    </div>
  );
});

export default ProgrammerCalculator;
