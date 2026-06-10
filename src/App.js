


import React, { useState } from 'react';

const buttonLayout = [
  ['C', 'DEL', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];

function App() {
  const [display, setDisplay] = useState('0');

  const calculate = (expression) => {
    try {
      const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');
      // eslint-disable-next-line no-new-func
      const result = Function(`"use strict"; return (${sanitized})`)();
      return String(result);
    } catch {
      return 'Erro';
    }
  };

  const isOperator = (char) => ['+', '-', '×', '÷', '*', '/'].includes(char);

  const appendValue = (value) => {
    if (display === 'Erro') {
      setDisplay(value === '.' ? '0.' : value);
      return;
    }

    if (value === '.') {
      const lastNumber = display.split(/[+\-×÷*/]/).pop();
      if (lastNumber.includes('.')) return;
      setDisplay((prev) => prev + value);
      return;
    }

    if (isOperator(value)) {
      const lastChar = display.slice(-1);
      if (isOperator(lastChar)) {
        setDisplay((prev) => prev.slice(0, -1) + value);
      } else {
        setDisplay((prev) => prev + value);
      }
      return;
    }

    if (display === '0') {
      setDisplay(value);
    } else {
      setDisplay((prev) => prev + value);
    }
  };

  const handleButton = (value) => {
    if (value === 'C') {
      setDisplay('0');
      return;
    }
    if (value === 'DEL') {
      setDisplay((prev) => {
        const next = prev.slice(0, -1);
        if (next === '' || next === '-') return '0';
        return next;
      });
      return;
    }
    if (value === '=') {
      setDisplay(calculate(display));
      return;
    }
    appendValue(value);
  };

  const styles = {
    page: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#121214',
      color: '#f5f5f5',
      fontFamily: 'Arial, sans-serif',
      padding: '24px',
    },
    calculator: {
      width: '320px',
      borderRadius: '24px',
      background: '#1f1f2a',
      boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
      overflow: 'hidden',
    },
    display: {
      padding: '28px 22px',
      fontSize: '2rem',
      textAlign: 'right',
      background: '#151521',
      wordBreak: 'break-all',
      minHeight: '80px',
    },
    buttons: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      padding: '24px',
    },
    row: {
      display: 'grid',
      gap: '12px',
    },
    button: {
      border: 'none',
      borderRadius: '16px',
      padding: '18px 0',
      fontSize: '1.1rem',
      fontWeight: 600,
      background: '#2a2a3d',
      color: '#f5f5f5',
      cursor: 'pointer',
      transition: 'transform 0.12s ease, background 0.12s ease',
    },
    buttonAccent: {
      background: '#ff8c00',
      color: '#fff',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.calculator}>
        <div style={styles.display}>{display}</div>
        <div style={styles.buttons}>
          {buttonLayout.map((row, rowIndex) => (
            <div
              key={`row-${rowIndex}`}
              style={{
                ...styles.row,
                gridTemplateColumns: `repeat(${row.length}, 1fr)`,
              }}
            >
              {row.map((btn) => {
                const accent = btn === '=' || btn === 'C' || btn === 'DEL' || ['÷', '×', '-', '+'].includes(btn);
                return (
                  <button
                    key={btn}
                    type="button"
                    onClick={() => handleButton(btn)}
                    style={{
                      ...styles.button,
                      ...(accent ? styles.buttonAccent : {}),
                    }}
                  >
                    {btn}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
