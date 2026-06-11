/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Landmark, TrendingUp, DollarSign, Shuffle, Percent, BarChart3 } from 'lucide-react';

export default function TVLMonitor() {
  const [tvl, setTvl] = useState<number>(124823480); // $124.8M
  const [activeUsers, setActiveUsers] = useState<number>(4821);
  const [kaminoApy, setKaminoApy] = useState<number>(12.84);
  const [driftRewards, setDriftRewards] = useState<number>(142410);

  useEffect(() => {
    const interval = setInterval(() => {
      // Gentle floating variables
      setTvl(prev => prev + Math.floor((Math.random() - 0.4) * 8500));
      setActiveUsers(prev => prev + (Math.random() > 0.85 ? 1 : 0));
      if (Math.random() > 0.7) {
        setKaminoApy(prev => Math.max(8, Math.min(22, prev + (Math.random() - 0.5) * 0.15)));
      }
      setDriftRewards(prev => prev + Math.floor(Math.random() * 4));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Simple static historical points for our custom sparkline
  const sparklineData = [118, 120, 119, 122, 121, 124, 123.5, 124.8];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full select-none">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Landmark className="h-5 w-5 text-emerald-400" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            Recyclical Treasury & Campaign Monitoring
          </h2>
        </div>
        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono uppercase font-bold">
          Ecosystem Stats
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* TVL Block */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-lg p-3">
          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Total Value Locked</span>
          <div className="text-lg font-bold font-mono text-white mt-1 flex items-baseline gap-0.5">
            <span className="text-xs text-zinc-400 font-sans font-normal">$</span>
            <span>{(tvl / 1000000).toFixed(2)}</span>
            <span className="text-[10px] text-zinc-400 font-sans font-normal ml-0.5">M</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 block mt-1">▲ +3.4% (24h)</span>
        </div>

        {/* Recycling velocity */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-lg p-3">
          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Recycling Velocity</span>
          <div className="text-lg font-bold font-mono text-cyan-400 mt-1">
            97.35%
          </div>
          <span className="text-[9px] font-mono text-zinc-500 block mt-1">Active deployment on-chain</span>
        </div>

        {/* Compound APY */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-lg p-3">
          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">Vault yield (APY)</span>
          <div className="text-lg font-bold font-mono text-purple-400 mt-1">
            {kaminoApy.toFixed(2)}%
          </div>
          <span className="text-[9px] font-mono text-purple-400 block mt-1">Kamino + Drift loops</span>
        </div>

        {/* Position count */}
        <div className="bg-zinc-950 border border-zinc-850 rounded-lg p-3">
          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">NFT Position Receipts</span>
          <div className="text-lg font-bold font-mono text-white mt-1">
            {activeUsers.toLocaleString()}
          </div>
          <span className="text-[9px] font-mono text-zinc-500 block mt-1">Bubblegum Merkle leaves</span>
        </div>
      </div>

      {/* Yield graph visualization */}
      <div className="flex-1 bg-zinc-950 border border-zinc-850 rounded-lg p-4 flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2">
          <span className="text-[10px] text-zinc-400 flex items-center gap-1.5 font-bold uppercase">
            <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
            Recyclical TVL Growth Trend
          </span>
          <span className="text-[10px] text-zinc-500 font-mono">LTM timeframe</span>
        </div>

        <div className="h-[120px] flex items-end justify-between gap-1 border-b border-l border-zinc-800/80 px-2 py-1 relative">
          {/* Custom SVG line representing TVL climb */}
          <div className="absolute inset-0 z-0 opacity-15">
            <svg viewBox="0 0 400 100" className="w-full h-full">
              <path
                d="M 10 90 Q 75 70 150 78 T 290 35 T 390 12"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
              {/* Dots */}
              <circle cx="10" cy="90" r="3" fill="#10b981" />
              <circle cx="150" cy="78" r="3" fill="#10b981" />
              <circle cx="290" cy="35" r="3" fill="#10b981" />
              <circle cx="390" cy="12" r="3" fill="#10b981" />
            </svg>
          </div>

          <div className="flex flex-col justify-between text-[8px] text-zinc-500 absolute left-2 top-2 bottom-2">
            <span>$125M</span>
            <span>$120M</span>
            <span>$115M</span>
          </div>

          <div className="relative z-10 w-full h-[80px] flex items-end justify-between px-8 text-[9px] text-zinc-500">
            <span>Q3 25</span>
            <span>Q4 25</span>
            <span>Genesis Airdrop</span>
            <span className="font-bold text-emerald-400 text-[10px]">Today</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-400 leading-normal bg-zinc-900/60 p-2.5 rounded border border-zinc-900">
          <p className="flex-1 pr-4">
            Emissions are auto-adjusted hourly based on average <strong>shredstream simulation velocity</strong>. Position receipts receive dynamic boosts.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] uppercase tracking-wide text-zinc-400 font-bold">Stable Emissions Lock</span>
          </div>
        </div>
      </div>
    </div>
  );
}
