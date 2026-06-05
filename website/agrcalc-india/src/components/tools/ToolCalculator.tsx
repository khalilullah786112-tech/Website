'use client';

import { useState, useCallback } from 'react';
import { Calculator, RotateCcw, Copy, CheckCheck, AlertCircle } from 'lucide-react';
import type { Tool } from '@/data/tools';
import { formatNumber } from '@/lib/utils';

interface Props {
  tool: Tool;
  calculateLabel?: string;
  resetLabel?: string;
  resultLabel?: string;
  enterValueLabel?: string;
  copyLabel?: string;
}

export function ToolCalculator({
  tool,
  calculateLabel = 'Calculate',
  resetLabel = 'Reset',
  resultLabel = 'Result',
  enterValueLabel = 'Enter value',
  copyLabel = 'Copy Result',
}: Props) {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCalculate = useCallback(() => {
    const val = parseFloat(inputValue.replace(/,/g, ''));
    if (inputValue.trim() === '') {
      setError('Please enter a value.');
      setResult(null);
      return;
    }
    if (isNaN(val)) {
      setError('Please enter a valid number.');
      setResult(null);
      return;
    }
    if (val < 0) {
      setError('Please enter a positive number.');
      setResult(null);
      return;
    }
    if (val > 10000000) {
      setError('Value seems unusually large. Please verify your input.');
      setResult(null);
      return;
    }
    setError('');
    setResult(val * tool.conversionFactor);
  }, [inputValue, tool.conversionFactor]);

  const handleReset = () => {
    setInputValue('');
    setResult(null);
    setError('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (result === null) return;
    await navigator.clipboard.writeText(formatNumber(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleCalculate();
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-primary-light border-b border-border px-6 py-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
          <Calculator size={18} className="text-white" />
        </div>
        <div>
          <h2 className="font-bold text-foreground text-base">{tool.name}</h2>
          <p className="text-xs text-muted">{tool.fromUnit} → {tool.toUnit}</p>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Input */}
        <div>
          <label htmlFor="calc-input" className="block text-sm font-semibold text-foreground mb-2">
            Enter value in {tool.fromUnit}
          </label>
          <div className="relative">
            <input
              id="calc-input"
              type="number"
              inputMode="decimal"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setError('');
                setResult(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder={`${enterValueLabel} (${tool.fromUnit})`}
              className="input-field pr-20 text-lg"
              min="0"
              step="any"
              aria-describedby={error ? 'calc-error' : undefined}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted bg-surface px-2 py-0.5 rounded">
              {tool.fromUnit}
            </span>
          </div>
          {error && (
            <div id="calc-error" className="flex items-center gap-1.5 mt-2 text-sm text-red-600" role="alert">
              <AlertCircle size={14} />
              {error}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button onClick={handleCalculate} className="btn-primary flex-1 justify-center text-base py-3">
            <Calculator size={18} />
            {calculateLabel}
          </button>
          <button onClick={handleReset} className="flex items-center gap-1.5 px-4 py-3 rounded-lg border border-border text-foreground hover:bg-surface transition-colors font-medium">
            <RotateCcw size={16} />
            {resetLabel}
          </button>
        </div>

        {/* Result */}
        {result !== null && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-green-700 uppercase tracking-wider mb-1">{resultLabel}</p>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-3xl md:text-4xl font-bold text-primary">
                    {formatNumber(result)}
                  </span>
                  <span className="text-lg text-green-700 font-semibold">{tool.toUnit}</span>
                </div>
                <p className="text-sm text-green-700 mt-2">
                  <span className="font-semibold">{formatNumber(parseFloat(inputValue))} {tool.fromUnit}</span>
                  {' = '}
                  <span className="font-semibold">{formatNumber(result)} {tool.toUnit}</span>
                </p>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-xs font-medium text-green-700 border border-green-300 rounded-lg px-3 py-2 hover:bg-green-100 transition-colors shrink-0"
              >
                {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : copyLabel}
              </button>
            </div>
          </div>
        )}

        {/* Formula */}
        <div className="bg-surface rounded-lg px-4 py-3 border border-border">
          <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Formula</p>
          <code className="text-sm font-mono text-foreground">{tool.formula}</code>
        </div>
      </div>
    </div>
  );
}
