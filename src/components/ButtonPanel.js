import React from 'react';
import Button from './Button';

const ButtonPanel = ({ onButtonClick }) => {
  return (
    <div className="button-panel">
      <div className="number-pad">
        <Button label="AC" onClick={() => onButtonClick('AC')} className="light-gray" />
        <Button label="+/-" onClick={() => onButtonClick('+/-')} className="light-gray" />
        <Button label="%" onClick={() => onButtonClick('%')} className="light-gray" />
        <Button label="7" onClick={() => onButtonClick('7')} />
        <Button label="8" onClick={() => onButtonClick('8')} />
        <Button label="9" onClick={() => onButtonClick('9')} />
        <Button label="4" onClick={() => onButtonClick('4')} />
        <Button label="5" onClick={() => onButtonClick('5')} />
        <Button label="6" onClick={() => onButtonClick('6')} />
        <Button label="1" onClick={() => onButtonClick('1')} />
        <Button label="2" onClick={() => onButtonClick('2')} />
        <Button label="3" onClick={() => onButtonClick('3')} />
        <Button label="0" onClick={() => onButtonClick('0')} className="zero" />
        <Button label="." onClick={() => onButtonClick('.')} />
      </div>
      <div className="operator-pad">
        <Button label="÷" onClick={() => onButtonClick('÷')} className="operator" />
        <Button label="×" onClick={() => onButtonClick('×')} className="operator" />
        <Button label="-" onClick={() => onButtonClick('-')} className="operator" />
        <Button label="+" onClick={() => onButtonClick('+')} className="operator" />
        <Button label="=" onClick={() => onButtonClick('=')} className="operator" />
      </div>
    </div>
  );
};

export default ButtonPanel;