/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Cpu, RefreshCw, Sparkles, TrendingUp, HelpCircle, AlertOctagon, CheckSquare } from 'lucide-react';
import { AIStrategy } from '../types';

export default function AIEvolutionEngine() {
  const [generation, setGeneration] = useState(142);
  const [isEvolving, setIsEvolving] = useState(false);
  const [strategies, setStrategies] = useState<AIStrategy[]>([
    {
      id: "strat1",
      name: "Meteora Dev Arb Multi-Hop",
      version: "v4.2.1",
      description: "Exploits deviations in stable pools on Meteora with dynamic Jupiter routes.",
      profitThreshold: 0.12, // SOL
      priorityFeeBps: 2500,
      jitoTipPercent: 70,
      hedgedRatio: 0.0,
      sharpeRatio: 3.14,
      winRate: 89.2,
      status: "active",
    },
    {
      id: "strat2",
      name: "Sol SOL/USDC Phoenix Hedged",
      version: "v3.9.5",
      description: "Provides MM quotes on Phoenix, dynamically short-hedging on Drift Perp pools.",
      profitThreshold: 0.45,
      priorityFeeBps: 4200,
      jitoTipPercent: 75,
      hedgedRatio: 0.65,
      sharpeRatio: 2.85,
      winRate: 81.4,
      status: "active",
    },
    {
      id: "strat3",
      name: "USDT/USDC Stable de-peg Snatcher",
      version: "v5.0.0",
      description: "Snaps up minor peg deviations across Orca Whirlpools inside low-slippage slots.",
      profitThreshold: 0.05,
      priorityFeeBps: 1500,
      jitoTipPercent: 60,
      hedgedRatio: 0.0,
      sharpeRatio: 4.02,
      winRate: 98.1,
      status: "active",
    },
  ]);

  const triggerEvolution = () => {
    setIsEvolving(true);
    setGeneration(prev => prev + 1);

    // Mock an evolutionary process taking 1.5 seconds
    setTimeout(() => {
      setStrategies(prev =>
        prev.map(strat => {
          // Mutate strategy parameters
          const deltaSharpe = (Math.random() - 0.3) * 0.4;
          const deltaWin = (Math.random() - 0.4) * 2;
          const deltaTip = Math.random() > 0.7 ? (Math.random() > 0.5 ? 5 : -5) : 0;

          // Bump subversion
          const parts = strat.version.substring(1).split('.');
          const patch = parseInt(parts[2]) + 1;
          const key = (Math.random() * 10).toString(16).substring(0,2);

          return {
            ...strat,
            version: `v${parts[0]}.${parts[1]}.${patch}`,
            sharpeRatio: Math.max(1.5, Math.min(5.0, strat.sharpeRatio + deltaSharpe)),
            winRate: Math.max(70, Math.min(99.9, strat.winRate + deltaWin)),
            jitoTipPercent: Math.min(90, Math.max(50, strat.jitoTipPercent + deltaTip)),
            status: "active",
          };
        })
      );
      setIsEvolving(false);
    }, 1500);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full select-none">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-5 w-5 text-purple-400 animate-pulse" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            AI Evolution & Mutative Strategy Optimizer
          </h2>
        </div>
        <span className="text-[10px] bg-purple-500/15 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded font-mono uppercase font-bold">
          Gen {generation}
        </span>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <p className="text-[11px] text-zinc-400 leading-normal font-sans">
          The recursive cognitive network runs evolutionary optimization. After each epoch, successful trades and missed allocations are digested to mutate spreads, Jito dynamic tips, and priority fees.
        </p>

        {/* Strategies Cards */}
        <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] scrollbar-thin">
          {strategies.map(strat => {
            const isTopClass = strat.sharpeRatio > 3.5;

            return (
              <div
                key={strat.id}
                className="bg-zinc-950 border border-zinc-850 p-3 rounded-lg flex flex-col gap-2 relative overflow-hidden group"
              >
                {isTopClass && (
                  <div className="absolute top-0 right-0 h-10 w-10 overflow-hidden select-none pointer-events-none">
                    <div className="absolute top-1 right-[-15px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[6px] font-mono tracking-widest font-bold py-0.5 px-5 rotate-45 uppercase">
                      Elite
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-semibold text-zinc-100 flex items-center gap-1.5">
                      <span>{strat.name}</span>
                      <span className="text-[9px] font-mono text-zinc-500">{strat.version}</span>
                    </h3>
                    <p className="text-[10px] text-zinc-400 mt-0.5 leading-normal">{strat.description}</p>
                  </div>
                </div>

                {/* Performance indicators */}
                <div className="grid grid-cols-4 gap-2 border-t border-zinc-900 pt-2 text-xs font-mono">
                  <div>
                    <span className="text-[8px] text-zinc-500 uppercase block">Sharpe Ratio</span>
                    <span className="text-zinc-200 font-bold">{strat.sharpeRatio.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-zinc-500 uppercase block">Win Probability</span>
                    <span className="text-zinc-200 font-bold text-cyan-400">{strat.winRate.toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-zinc-500 uppercase block">Jito Split</span>
                    <span className="text-zinc-200">{strat.jitoTipPercent}% tip</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-zinc-500 uppercase block">Delta Hedge</span>
                    <span className="text-zinc-200">{strat.hedgedRatio > 0 ? `${(strat.hedgedRatio * 100).toFixed(0)}%` : '0%'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Evolve button */}
        <button
          onClick={triggerEvolution}
          disabled={isEvolving}
          className={`w-full py-2.5 rounded-md font-sans text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isEvolving
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border-zinc-700'
              : 'bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 hover:opacity-90 text-white shadow shadow-purple-500/25 border border-purple-500/20'
          }`}
        >
          {isEvolving ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Breeding New Generation & Backtesting...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Mutate Strategy Weights</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
