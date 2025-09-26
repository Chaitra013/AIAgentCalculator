import React, { useState, useEffect, useRef } from 'react';
import BasicCalculator from './BasicCalculator';
import ScientificCalculator from './ScientificCalculator';
import ProgrammerCalculator from './ProgrammerCalculator';
import HistoryDisplay from './HistoryDisplay';
import './CalculatorContainer.css';

const CalculatorContainer = () => {
  const [calculatorType, setCalculatorType] = useState('basic'); // 'basic', 'scientific', 'programmer'
  const [showMenu, setShowMenu] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const calculatorRef = useRef();

  useEffect(() => {
    const handleKeyDown = (event) => {
      const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '=', 'Enter', 'Backspace', 'c', 'a'];
      let buttonValue = event.key;

      if (buttonValue === 'Enter') {
        event.preventDefault();
        buttonValue = '=';
      }

      if (!allowedKeys.includes(buttonValue)) {
        return;
      }

      if (buttonValue === 'Backspace') {
        buttonValue = 'C';
      } else if (buttonValue === 'a') {
        buttonValue = 'AC';
      }

      if (calculatorRef.current && calculatorRef.current.handleButtonClick) {
        calculatorRef.current.handleButtonClick(buttonValue);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleCalculatorType = (type) => {
    setCalculatorType(type);
    setShowMenu(false); // Close menu after selection
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const addHistoryEntry = (entry) => {
    setHistory((prevHistory) => [...prevHistory, entry]);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const toggleHistoryDisplay = () => {
    setShowHistory(!showHistory);
    setShowMenu(false); // Close menu after selection
  };

  const renderCalculator = () => {
    switch (calculatorType) {
      case 'basic':
        return <BasicCalculator ref={calculatorRef} addHistoryEntry={addHistoryEntry} clearHistory={clearHistory} />;
      case 'scientific':
        return <ScientificCalculator ref={calculatorRef} addHistoryEntry={addHistoryEntry} clearHistory={clearHistory} />;
      case 'programmer':
        return <ProgrammerCalculator ref={calculatorRef} addHistoryEntry={addHistoryEntry} clearHistory={clearHistory} />;
      default:
        return <BasicCalculator ref={calculatorRef} addHistoryEntry={addHistoryEntry} clearHistory={clearHistory} />;
    }
  };

  return (
    <div className="calculator-container">
      <div className="menu-icon" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
      {showMenu && (
        <div className="menu-options">
          <button onClick={() => toggleCalculatorType('basic')}>Basic</button>
          <button onClick={() => toggleCalculatorType('scientific')}>Scientific</button>
          <button onClick={() => toggleCalculatorType('programmer')}>Programmer</button>
          <button onClick={toggleHistoryDisplay}>
            {showHistory ? 'Hide History' : 'Show History'}
          </button>
          <button onClick={clearHistory}>Clear History</button>
        </div>
      )}
      {renderCalculator()}
      {showHistory && <HistoryDisplay history={history} />}
    </div>
  );
};

export default CalculatorContainer;
