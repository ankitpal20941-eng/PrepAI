import React, { useState } from 'react';
import { X, Minimize2, RotateCcw, Delete } from 'lucide-react';

const ScientificCalculator = ({ isOpen, onClose, examTitle = 'CBT Scientific Calculator' }) => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [isRad, setIsRad] = useState(false);
  const [memory, setMemory] = useState(0);

  if (!isOpen) return null;

  // Helper to append tokens
  const appendToken = (token) => {
    if (display === '0' || display === 'Error') {
      setDisplay(token);
    } else {
      setDisplay(prev => prev + token);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setExpression('');
  };

  const handleBackspace = () => {
    if (display.length <= 1 || display === 'Error') {
      setDisplay('0');
    } else {
      setDisplay(prev => prev.slice(0, -1));
    }
  };

  // Safe Math evaluation without dangerous eval
  const handleCalculate = () => {
    try {
      let expr = display
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI.toString())
        .replace(/\be\b/g, Math.E.toString());

      // Replace functions with Math equivalents
      // Trigonometric functions respecting Deg/Rad
      const trigScale = isRad ? 1 : Math.PI / 180;

      expr = expr.replace(/sin\(([^)]+)\)/g, (_, val) => Math.sin(safeEval(val) * trigScale));
      expr = expr.replace(/cos\(([^)]+)\)/g, (_, val) => Math.cos(safeEval(val) * trigScale));
      expr = expr.replace(/tan\(([^)]+)\)/g, (_, val) => Math.tan(safeEval(val) * trigScale));
      expr = expr.replace(/ln\(([^)]+)\)/g, (_, val) => Math.log(safeEval(val)));
      expr = expr.replace(/log\(([^)]+)\)/g, (_, val) => Math.log10(safeEval(val)));
      expr = expr.replace(/sqrt\(([^)]+)\)/g, (_, val) => Math.sqrt(safeEval(val)));
      expr = expr.replace(/\^/g, '**');

      const result = safeEval(expr);
      if (typeof result === 'number' && !isNaN(result) && isFinite(result)) {
        // Round cleanly to 8 decimal places max to avoid floating point noise
        const formatted = Math.round(result * 100000000) / 100000000;
        setExpression(display + ' =');
        setDisplay(formatted.toString());
      } else {
        setDisplay('Error');
      }
    } catch {
      setDisplay('Error');
    }
  };

  const safeEval = (str) => {
    // Only allow numbers, math operators, parens, and decimal points
    const sanitized = String(str).replace(/[^0-9+\-*/().eE**]/g, '');
    if (!sanitized) return 0;
    // Function constructor limited strictly to arithmetic
    return Function(`'use strict'; return (${sanitized})`)();
  };

  // Specific scientific function shortcuts
  const applyFunc = (funcName) => {
    try {
      const val = parseFloat(display);
      if (isNaN(val)) return;
      let res = 0;
      const angle = isRad ? val : (val * Math.PI) / 180;

      switch (funcName) {
        case 'sin': res = Math.sin(angle); break;
        case 'cos': res = Math.cos(angle); break;
        case 'tan': res = Math.tan(angle); break;
        case 'sqrt': res = Math.sqrt(val); break;
        case 'cbrt': res = Math.cbrt(val); break;
        case 'sq': res = Math.pow(val, 2); break;
        case 'cube': res = Math.pow(val, 3); break;
        case 'inv': res = 1 / val; break;
        case 'ln': res = Math.log(val); break;
        case 'log10': res = Math.log10(val); break;
        case 'exp': res = Math.exp(val); break;
        case 'fact':
          if (val < 0 || val > 170 || !Number.isInteger(val)) {
            setDisplay('Error');
            return;
          }
          res = 1;
          for (let i = 2; i <= val; i++) res *= i;
          break;
        case 'neg': res = -val; break;
        default: return;
      }
      const formatted = Math.round(res * 100000000) / 100000000;
      setExpression(`${funcName}(${display}) =`);
      setDisplay(formatted.toString());
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="fixed top-16 right-4 sm:right-8 z-50 w-[340px] sm:w-[380px] rounded-xl border border-[#242728] bg-[#0c0d0e]/95 backdrop-blur-md shadow-2xl p-4 font-mono select-none animate-in fade-in zoom-in-95 duration-150">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242728] pb-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#57c1ff] animate-pulse" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Virtual Scientific Calc
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsRad(!isRad)}
            className={`px-2 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
              isRad ? 'bg-[#57c1ff] text-black' : 'bg-[#1a1b1d] text-[#9c9c9d] hover:text-white'
            }`}
            title="Toggle Radians / Degrees"
          >
            {isRad ? 'RAD' : 'DEG'}
          </button>
          <button
            onClick={onClose}
            className="p-1 rounded text-[#9c9c9d] hover:text-white hover:bg-[#1a1b1d] transition cursor-pointer"
            title="Close Calculator"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Screen Display */}
      <div className="rounded-lg bg-[#07080a] border border-[#242728] p-3 text-right mb-3">
        <div className="text-[10px] text-[#6a6b6c] h-4 overflow-hidden truncate">
          {expression || ' '}
        </div>
        <div className="text-xl sm:text-2xl font-bold text-[#57c1ff] overflow-x-auto whitespace-nowrap scrollbar-none">
          {display}
        </div>
      </div>

      {/* Keypad Grid */}
      <div className="grid grid-cols-5 gap-1.5 text-xs font-bold">
        {/* Row 1: Memory & Clear */}
        <button onClick={() => setMemory(0)} className="mc-calc-btn text-[10px] text-amber-400">MC</button>
        <button onClick={() => setDisplay(memory.toString())} className="mc-calc-btn text-[10px] text-amber-400">MR</button>
        <button onClick={() => setMemory(parseFloat(display) || 0)} className="mc-calc-btn text-[10px] text-amber-400">MS</button>
        <button onClick={handleBackspace} className="mc-calc-btn text-rose-400" title="Backspace">⌫</button>
        <button onClick={handleClear} className="mc-calc-btn bg-rose-950/40 text-rose-400 hover:bg-rose-900/50">C</button>

        {/* Row 2: Trig & Constants */}
        <button onClick={() => applyFunc('sin')} className="mc-calc-btn text-cyan-300">sin</button>
        <button onClick={() => applyFunc('cos')} className="mc-calc-btn text-cyan-300">cos</button>
        <button onClick={() => applyFunc('tan')} className="mc-calc-btn text-cyan-300">tan</button>
        <button onClick={() => appendToken('π')} className="mc-calc-btn text-emerald-400">π</button>
        <button onClick={() => appendToken('e')} className="mc-calc-btn text-emerald-400">e</button>

        {/* Row 3: Powers & Roots */}
        <button onClick={() => applyFunc('ln')} className="mc-calc-btn text-cyan-300">ln</button>
        <button onClick={() => applyFunc('log10')} className="mc-calc-btn text-cyan-300">log</button>
        <button onClick={() => applyFunc('sqrt')} className="mc-calc-btn text-purple-400">√x</button>
        <button onClick={() => applyFunc('sq')} className="mc-calc-btn text-purple-400">x²</button>
        <button onClick={() => appendToken('^')} className="mc-calc-btn text-purple-400">xʸ</button>

        {/* Row 4: Math Helpers */}
        <button onClick={() => appendToken('(')} className="mc-calc-btn text-zinc-400">(</button>
        <button onClick={() => appendToken(')')} className="mc-calc-btn text-zinc-400">)</button>
        <button onClick={() => applyFunc('inv')} className="mc-calc-btn text-purple-400">1/x</button>
        <button onClick={() => applyFunc('fact')} className="mc-calc-btn text-purple-400">n!</button>
        <button onClick={() => appendToken('÷')} className="mc-calc-btn bg-[#1a1b1d] text-[#57c1ff] text-sm">÷</button>

        {/* Row 5: 7 8 9 * */}
        <button onClick={() => appendToken('7')} className="mc-calc-num">7</button>
        <button onClick={() => appendToken('8')} className="mc-calc-num">8</button>
        <button onClick={() => appendToken('9')} className="mc-calc-num">9</button>
        <button onClick={() => applyFunc('neg')} className="mc-calc-btn text-zinc-400">±</button>
        <button onClick={() => appendToken('×')} className="mc-calc-btn bg-[#1a1b1d] text-[#57c1ff] text-sm">×</button>

        {/* Row 6: 4 5 6 - */}
        <button onClick={() => appendToken('4')} className="mc-calc-num">4</button>
        <button onClick={() => appendToken('5')} className="mc-calc-num">5</button>
        <button onClick={() => appendToken('6')} className="mc-calc-num">6</button>
        <button onClick={() => appendToken('%')} className="mc-calc-btn text-zinc-400">%</button>
        <button onClick={() => appendToken('-')} className="mc-calc-btn bg-[#1a1b1d] text-[#57c1ff] text-sm">-</button>

        {/* Row 7: 1 2 3 + */}
        <button onClick={() => appendToken('1')} className="mc-calc-num">1</button>
        <button onClick={() => appendToken('2')} className="mc-calc-num">2</button>
        <button onClick={() => appendToken('3')} className="mc-calc-num">3</button>
        <button onClick={() => appendToken('.')} className="mc-calc-num">.</button>
        <button onClick={() => appendToken('+')} className="mc-calc-btn bg-[#1a1b1d] text-[#57c1ff] text-sm">+</button>

        {/* Row 8: 0 and = */}
        <button onClick={() => appendToken('0')} className="col-span-2 mc-calc-num">0</button>
        <button onClick={() => appendToken('00')} className="mc-calc-num">00</button>
        <button
          onClick={handleCalculate}
          className="col-span-2 rounded-lg bg-[#57c1ff] hover:bg-[#78cfff] text-black font-extrabold text-sm py-2 shadow-lg transition active:scale-95 cursor-pointer"
        >
          =
        </button>
      </div>

      <div className="mt-3 text-[9px] text-[#6a6b6c] text-center border-t border-[#1a1b1d] pt-1.5">
        GATE / JEE standard precision • Keyboard inputs supported
      </div>
    </div>
  );
};

export default ScientificCalculator;
