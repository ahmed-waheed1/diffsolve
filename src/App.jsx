import React, { useState } from 'react';
import * as math from 'mathjs';

export default function DifferentiationSolver() {
  const [equation, setEquation] = useState('x^2 + 3*x + 5');
  const [variable, setVariable] = useState('x');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const solveDerivative = () => {
    try {
      setError('');
      const derivative = math.derivative(equation, variable);
      const simplified = math.simplify(derivative.toString());
      setResult(simplified.toString());
    } catch {
      setError('Invalid equation. Please check your input.');
      setResult('');
    }
  };

  const examples = [
    { eq: 'x^2 + 3*x + 5', desc: 'Polynomial' },
    { eq: 'sin(x)', desc: 'Trigonometric' },
    { eq: 'e^x', desc: 'Exponential' },
    { eq: 'x^3 * cos(x)', desc: 'Product' },
    { eq: 'ln(x)', desc: 'Logarithm' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2">
            Differentiation Solver
          </h1>
          <p className="text-gray-600 mb-8">
            Enter a mathematical equation to find its derivative
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Equation
              </label>
              <input
                type="text"
                value={equation}
                onChange={(e) => setEquation(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none text-lg font-mono"
                placeholder="e.g., x^2 + 3*x + 5"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Variable (differentiate with respect to)
              </label>
              <input
                type="text"
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none text-lg font-mono"
                placeholder="e.g., x"
              />
            </div>

            <button
              onClick={solveDerivative}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
            >
              Calculate Derivative
            </button>

            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {result && (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-900 mb-2">
                  Result:
                </h3>
                <div className="bg-white rounded-lg p-4 border border-green-300">
                  <p className="text-sm text-gray-600 mb-1">
                    d/d{variable} ({equation}) =
                  </p>
                  <p className="text-2xl font-mono font-bold text-indigo-900">
                    {result}
                  </p>
                </div>
              </div>
            )}

            <div className="border-t-2 border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Try these examples:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {examples.map((ex, idx) => (
                  <button
                    key={idx}
                    onClick={() => setEquation(ex.eq)}
                    className="text-left bg-gray-50 hover:bg-indigo-50 border-2 border-gray-200 hover:border-indigo-300 rounded-lg p-3 transition duration-200"
                  >
                    <p className="text-sm text-gray-600 mb-1">{ex.desc}</p>
                    <p className="font-mono text-indigo-900">{ex.eq}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}