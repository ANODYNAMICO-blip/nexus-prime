/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Shield, Radio, Activity, Database, Cpu, ChevronRight } from 'lucide-react';

export default function Header() {
  const [slot, setSlot] = useState(274892019);
  const [priorityFee, setPriorityFee] = useState(3250); // micro-lamports
  const [jitoLatency, setJitoLatency] = useState(48); // ms

  useEffect(() => {
    const timer = setInterval(() => {
      setSlot(prev => prev + 1);
      if (Math.random() > 0.6) {
        setPriorityFee(prev => Math.max(1000, Math.min(10000, prev + Math.floor((Math.random() - 0.5) * 800))));
      }
      if (Math.random() > 0.8) {
        setJitoLatency(prev => Math.max(25, Math.min(95, prev + Math.floor((Math.random() - 0.5) * 10))));
      }
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="border-b border-zinc-800 bg-zinc-950 px-6 py-4 flex flex-wrap items-center justify-between gap-4 select-none">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="h-4 w-4 bg-emerald-500 rounded-full animate-ping absolute opacity-45" />
          <div className="h-4 w-4 bg-emerald-500 rounded-full border border-black relative flex items-center justify-center">
            <div className="h-1.5 w-1.5 bg-black rounded-full" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold font-sans tracking-tight text-white">NEXUS PRIME</h1>
            <span className="bg-emerald-500/10 text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded border border-emerald-500/20">
              Mainnet Sovereign v2.4.2
            </span>
          </div>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">Self-Evolving Recyclical Jito MEV Engine</p>
        </div>
      </div>

      <div className="flex items-center gap-4 flex-wrap text-xs font-mono">
        {/* Slot tracker */}
        <div className="bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 flex items-center gap-2.5">
          <Database className="h-3.5 w-3.5 text-zinc-400" />
          <div>
            <div className="text-[9px] uppercase tracking-wider text-zinc-500">Active Slot</div>
            <div className="text-zinc-200 font-bold tracking-wide">{slot.toLocaleString()}</div>
          </div>
        </div>

        {/* Priority Fee Tracker */}
        <div className="bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 flex items-center gap-2.5">
          <Cpu className="h-3.5 w-3.5 text-cyan-400" />
          <div>
            <div className="text-[9px] uppercase tracking-wider text-zinc-500">Dynamic Priority Fee</div>
            <div className="text-cyan-200 hover:text-cyan-400 transition-colors font-bold tracking-wide">
              {(priorityFee / 1000).toFixed(2)} k-lamports
            </div>
          </div>
        </div>

        {/* Jito latency */}
        <div className="bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 flex items-center gap-2.5">
          <Radio className="h-3.5 w-3.5 text-blue-400" />
          <div>
            <div className="text-[9px] uppercase tracking-wider text-zinc-500">Jito Amsterdam Relay</div>
            <div className="text-zinc-200 font-bold flex items-center gap-1.5">
              <span>{jitoLatency} ms</span>
              <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full" />
            </div>
          </div>
        </div>

        {/* Security / Audit badge */}
        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-md px-3.5 py-1.5 flex items-center gap-2 text-emerald-400">
          <Shield className="h-3.5 w-3.5" />
          <div>
            <div className="text-[8px] uppercase tracking-wider text-emerald-500">Reverse Red-Teamer</div>
            <div className="font-bold uppercase tracking-wide text-[10px]">Hardened</div>
          </div>
        </div>
      </div>
    </header>
  );
}
