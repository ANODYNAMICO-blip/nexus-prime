/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowDown, Play, HelpCircle, CheckCircle, XCircle, AlertTriangle, Coins, RefreshCw, Zap } from 'lucide-react';

export default function JitoBundleConstructor() {
  const [profit, setProfit] = useState<number>(1.2); // Expected gross profit in SOL
  const [tipPercent, setTipPercent] = useState<number>(70); // Dynamic tip percent
  const [slippage, setSlippage] = useState<number>(0.5); // Slippage tolerance in percent
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [simulationStatus, setSimulationStatus] = useState<'idle' | 'success' | 'failed' | 'simulating'>('idle');

  // Compute values
  const tipAmount = (profit * (tipPercent / 100));
  const netProfit = profit - tipAmount;

  // Static 5-step bundle blueprint
  const [bundleSteps] = useState([
    {
      id: 'tx1',
      num: 1,
      title: 'Flash Loan / Borrow Capital',
      desc: 'USDC borrowed from Kamino Pool.',
      program: 'KaminoLending1111111111111111111111111111',
      details: 'Borrowed: 150,000 USDC',
    },
    {
      id: 'tx2',
      num: 2,
      title: 'Jupiter V6 Swap route A',
      desc: 'Buy Token A cheap on Orca.',
      program: 'JUP6Lp3E1tRs7ykRDTF8vP7m9gQkC5wT9kx1yS6p2y4',
      details: 'USDC -> Token A (Output: 12,482 A)',
    },
    {
      id: 'tx3',
      num: 3,
      title: 'Jupiter V6 Swap route B',
      desc: 'Sell Token A premium on Raydium.',
      program: 'JUP6Lp3E1tRs7ykRDTF8vP7m9gQkC5wT9kx1yS6p2y4',
      details: 'Token A -> USDC (Output: 151,200 USDC)',
    },
    {
      id: 'tx4',
      num: 4,
      title: 'Drift Perpetual Hedge Position',
      desc: 'Hedge portfolio volatility against drop.',
      program: 'dRftPZN33SMGDu8tE3Z8bW9vN2kxZ9pS2S5S6S7S8S9',
      details: 'Delta short hedging size: 10,000 USDC',
    },
    {
      id: 'tx5',
      num: 5,
      title: 'Trigger Recycle & Distribute Tip',
      desc: 'Harvest profits, deposit to Recyclical Vault configuration, send tip to Jito address.',
      program: 'NEXUSPRIMEVAULTx111111111111111111111111111',
      details: `Vault Recycled: +1,200 USDC | Tip: ${tipAmount.toFixed(4)} SOL (to Jito)`,
    },
  ]);

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationStatus('simulating');
    setSimulationLogs([]);

    const logs = [
      `[0.0s] 🛰️ [NEXUS searcher] Connecting to Triton Yellowstone gRPC...`,
      `[0.4s] 🩺 [gRPC] ShredStream packet parsed. Detected stablecoin peg deviation inside slot 274892019!`,
      `[0.8s] 🧮 [AI Brain] Scored opportunity: Win confidence 98.4%. Allocating capital...`,
      `[1.3s] 📝 [Bundle Builder] Compiled 5 VersionedTransactions. Injecting jito_dont_front instruction...`,
      `[1.7s] ⚡ [Tip Optimiser] Calculated competitive dynamic Jito tip: ${tipPercent}% (${tipAmount.toFixed(4)} SOL). Base fee injected.`,
      `[2.2s] 🖥️ [Jito Client] Simulating Jito Bundle locally (simulateBundle)...`,
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        setSimulationLogs(prev => [...prev, logs[index]]);
        index++;
      } else {
        clearInterval(interval);
        // Check if slippage simulation causes failure or success
        // Simulating highly volatile fail condition if slippage is too low
        const randomFail = Math.random() < 0.2 || slippage < 0.2;
        if (randomFail) {
          setSimulationLogs(prev => [
            ...prev,
            `[2.8s] ❌ [Simulation Error] Transaction 3 reverted: Jupiter Slippage Tolerance Exceeded.`,
            `[3.0s] 🛡️ [MEV Protect] Jito Bundle execution halted! Atomicity preserved. 0 SOL tip spent. 0 borrow fees charged. No transaction state recorded on-chain. Safe reversion achieved.`
          ]);
          setSimulationStatus('failed');
          setIsSimulating(false);
        } else {
          setSimulationLogs(prev => [
            ...prev,
            `[2.6s] 💚 [Sim success] Simulation passed! Profit margin locked: +${profit} SOL equivalent.`,
            `[3.2s] 📬 [Relay] Transmitted Jito bundle to NA + EU relays securely.`,
            `[3.8s] 🎉 [BLOCKCHAIN] Jito bundle safely landed in slot 274892020!`,
            `[4.2s] 🏺 [Vault Recycled] Recyclical vault updated, cNFT Position Receipt minted! Transaction Hash: 5vN...xKp9qR`
          ]);
          setSimulationStatus('success');
          setIsSimulating(false);
        }
      }
    }, 400);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-amber-400" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            Jito Bundle Atomicity & Tipping Simulator
          </h2>
        </div>
        <span className="text-[10px] bg-amber-500/15 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-mono uppercase">
          Bundle Builder
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        {/* Visual pipeline list */}
        <div className="lg:col-span-7 flex flex-col gap-2">
          <h3 className="text-xs font-mono uppercase text-zinc-400 tracking-wider mb-1">
            Constructed 5-Tx Bundle Execution Flow
          </h3>

          <div className="space-y-2 relative">
            {/* Draw a connecting pipe on the background */}
            <div className="absolute left-[17px] top-6 bottom-6 w-0.5 bg-zinc-800/80 z-0" />

            {bundleSteps.map((step) => (
              <div
                key={step.id}
                className="bg-zinc-950/60 border border-zinc-850 hover:border-zinc-800 transition-colors p-3 rounded-lg flex gap-3 relative z-10"
              >
                <div className="h-8 w-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono font-bold text-xs text-amber-400 shrink-0 shadow-inner">
                  {step.num}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-zinc-100">{step.title}</h4>
                    <span className="text-[9px] font-mono text-zinc-500 max-w-[120px] truncate">
                      {step.program.substring(0, 9)}...
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">{step.desc}</p>
                  <div className="mt-1.5 bg-zinc-900/50 border border-zinc-850 px-2.5 py-1 rounded text-[9px] font-mono text-zinc-300">
                    {step.details}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Configuration sliders + terminal */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-zinc-950 border border-zinc-850 rounded-lg p-4 flex flex-col gap-3 font-mono text-xs">
            <h3 className="font-semibold text-zinc-200 uppercase tracking-wide text-[10px] border-b border-zinc-900 pb-1.5 flex items-center gap-1.5">
              <Coins className="h-3 w-3 text-amber-400" />
              Dynamic Tip Inputs
            </h3>

            {/* Profit target slider */}
            <div>
              <label className="text-[10px] text-zinc-500 uppercase flex justify-between mb-1">
                <span>Expected Arb Profit</span>
                <span className="text-emerald-400 font-bold">{profit.toFixed(2)} SOL</span>
              </label>
              <input
                type="range"
                min="0.1"
                max="5.0"
                step="0.1"
                value={profit}
                onChange={e => setProfit(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Jito tip splitter */}
            <div>
              <label className="text-[10px] text-zinc-500 uppercase flex justify-between mb-1">
                <span>Dynamic Tip Split (%)</span>
                <span className="text-amber-400 font-bold">{tipPercent}%</span>
              </label>
              <input
                type="range"
                min="50"
                max="90"
                step="5"
                value={tipPercent}
                onChange={e => setTipPercent(parseInt(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Slippage tolerance */}
            <div>
              <label className="text-[10px] text-zinc-500 uppercase flex justify-between mb-1">
                <span>Jupiter Route Slippage (%)</span>
                <span className={`font-bold ${slippage < 0.2 ? 'text-rose-400' : 'text-zinc-200'}`}>
                  {slippage.toFixed(1)}% {slippage < 0.2 && '(Highly Volatile Revert Risk)'}
                </span>
              </label>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.1"
                value={slippage}
                onChange={e => setSlippage(parseFloat(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            {/* Projected splits */}
            <div className="bg-zinc-900/60 border border-zinc-850 px-3 py-2.5 rounded flex justify-between items-center text-[10px] gap-2">
              <div className="flex flex-col">
                <span className="text-zinc-500 uppercase text-[8px]">Jito Tip</span>
                <span className="text-amber-400 font-bold font-mono">{tipAmount.toFixed(4)} SOL</span>
              </div>
              <div className="h-6 w-[1px] bg-zinc-850" />
              <div className="flex flex-col align-right text-right">
                <span className="text-zinc-500 uppercase text-[8px]">Net Recycled Profit</span>
                <span className="text-emerald-400 font-bold font-mono">{netProfit.toFixed(4)} SOL</span>
              </div>
            </div>

            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className={`w-full py-2 rounded-md font-sans text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer select-none ${
                isSimulating
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold shadow shadow-amber-500/25'
              }`}
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  <span>Simulating Bundle...</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Execute Jito simulation</span>
                </>
              )}
            </button>
          </div>

          {/* Simulation console output */}
          <div className="flex-1 bg-black/80 border border-zinc-800/80 rounded-lg p-3 flex flex-col font-mono text-[9px] text-zinc-300 min-h-[160px] h-[160px] overflow-y-auto">
            <div className="flex items-center justify-between text-zinc-500 border-b border-zinc-900 pb-1.5 mb-1.5">
              <span>LOCAL SIMULATOR CONSOLE</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="space-y-1 overflow-y-auto flex-1 h-[120px] scrollbar-thin">
              {simulationLogs.length === 0 && (
                <div className="text-zinc-500 italic h-full flex items-center justify-center">
                  Press "Execute Jito simulation" to trace on-chain bundle routing & safety checks...
                </div>
              )}
              {simulationLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log}
                </div>
              ))}
            </div>

            {simulationStatus !== 'idle' && simulationStatus !== 'simulating' && (
              <div className={`mt-2 p-1 px-2 rounded flex items-center gap-1.5 font-bold text-[9px] uppercase ${
                simulationStatus === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}>
                {simulationStatus === 'success' ? (
                  <>
                    <CheckCircle className="h-3 w-3" />
                    <span>Bundle confirmed atomic land!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-3 w-3" />
                    <span>Bundle reverted. Zero fee state logic preserved.</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
