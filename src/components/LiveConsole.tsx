/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Award, HelpCircle, Flame, Plus, Zap, Heart } from 'lucide-react';
import { WebhookEventLog } from '../types';

export default function LiveConsole() {
  const [logs, setLogs] = useState<WebhookEventLog[]>([
    {
      id: "log1",
      timestamp: "06:14:55",
      type: "SECURITY_RED_TEAM",
      message: "Reverse Pentester running simulated bundle manipulation. No vulnerabilities found.",
      payload: { system: "Searcher", state: "Secured" },
    },
    {
      id: "log2",
      timestamp: "06:14:57",
      type: "CROSS_CHAIN_INFLOW",
      message: "Wormhole Bridge VAA parsed. +12,500 USDC RWA received from Ethereum.",
      payload: { sourceChain: "Ethereum", asset: "US Treasury V2" },
    },
    {
      id: "log3",
      timestamp: "06:14:59",
      type: "MINT_CNFT",
      message: "Minted cNFT Position Receipt #41 to 9vNKeXp9qR...vS111111. Nonce: 41.",
      payload: { tree: "cmtDvXumGC...", canopyDepth: 12 },
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Periodic log generator (live monitoring simulator)
  useEffect(() => {
    const logInterval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];

      const eventPool = [
        {
          type: "SWAP" as const,
          message: "Yellowstone ShredStream detected dex price mismatch inside slot. Transmitting bundle...",
          payload: { route: "Raydium -> Orca", expectedProfit: "0.24 SOL", tip: "0.168 SOL" },
        },
        {
          type: "SECURITY_RED_TEAM" as const,
          message: "Oracle verification: Pyth SOL price fed confidently. Oracle uncertainty below threshold.",
          payload: { price: "$142.84", confidence: "0.00012%" },
        },
        {
          type: "PROFIT_RECYCLED" as const,
          message: "Recyle triggered on position 42. Generated performance fee: 1.25 USDC. Auto-compounding.",
          payload: { targetVault: "USDC-Vault", scoreAwarded: "+50" },
        },
        {
          type: "SECURITY_RED_TEAM" as const,
          message: "Red team swarms executed simulated replay attack on transaction execution. Blocked successfully.",
          payload: { protectionType: "jito_dont_front" },
        },
      ];

      const chosen = eventPool[Math.floor(Math.random() * eventPool.length)];
      const newLog: WebhookEventLog = {
        id: `random-${Math.random()}`,
        timestamp: timeStr,
        ...chosen,
      };

      setLogs(prev => [...prev, newLog].slice(-25)); // Keep last 25
    }, 4500);

    return () => clearInterval(logInterval);
  }, []);

  const triggerManualEvent = (type: WebhookEventLog['type']) => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];

    const messages: Record<WebhookEventLog['type'], string> = {
      SWAP: "Manual Swap Rebalance Signal Injected: Re-routing stablecoin deposits to highest Kamino pools.",
      MINT_CNFT: "cNFT position receipt minted via Bubblegum V2. Permanent delegate authority verified & locked.",
      CROSS_CHAIN_INFLOW: "Wormhole asset Bridge complete. Bridged $50,000 USD yield-bearing treasury. Minting receipts.",
      MUTATION_DEPLOYED: "AI Mutation deployed successfully: Modified priority fee multiplier to 1.8x.",
      PROFIT_RECYCLED: "Arb complete. 12.80 USDC harvested. 90% recycled directly back to Kamino liquidity campaigns.",
      SECURITY_RED_TEAM: "Penetration team simulation triggered: Simulated private key extraction attempt. Safe enclave blocks request.",
    };

    const newLog: WebhookEventLog = {
      id: `manual-${Math.random()}`,
      timestamp: timeStr,
      type,
      message: messages[type],
      payload: { source: "AI Admin Dashboard Client OverrideTrigger" },
    };

    setLogs(prev => [...prev, newLog]);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full select-none">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            Yellowstone ShredStream & Webhook Ticker
          </h2>
        </div>
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse mt-1" />
          <span className="text-[10px] text-zinc-500 font-mono">LIVE FEED</span>
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1 h-[270px]">
        {/* Terminal logs interface */}
        <div className="flex-1 bg-black/90 rounded-lg p-3 border border-zinc-850 font-mono text-[10px] leading-relaxed overflow-y-auto max-h-[300px]">
          <div className="text-zinc-600 border-b border-zinc-950 pb-1 mb-2 flex justify-between items-center text-[8px] uppercase">
            <span>Payload Stream (Yellowstone + Helius Webhooks)</span>
            <span>Logs: {logs.length}</span>
          </div>

          <div className="space-y-2">
            {logs.map((log) => {
              let labelBg = 'bg-zinc-800/80 text-zinc-400 border-zinc-700';

              if (log.type === 'SWAP') labelBg = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
              if (log.type === 'MINT_CNFT') labelBg = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
              if (log.type === 'CROSS_CHAIN_INFLOW') labelBg = 'bg-purple-500/10 text-purple-400 border-purple-500/20';
              if (log.type === 'PROFIT_RECYCLED') labelBg = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
              if (log.type === 'SECURITY_RED_TEAM') labelBg = 'bg-rose-500/10 text-rose-450 text-rose-400 border-rose-500/20';

              return (
                <div key={log.id} className="border-b border-zinc-950/40 pb-1.5 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-550 text-[9px] text-zinc-500 font-bold">{log.timestamp}</span>
                    <span className={`text-[8px] px-1 py-0.5 rounded border font-bold uppercase tracking-wider ${labelBg}`}>
                      {log.type}
                    </span>
                  </div>
                  <p className="text-zinc-200 mt-1 pl-1 leading-normal text-[10px]">{log.message}</p>
                </div>
              );
            })}
            <div ref={terminalEndRef} />
          </div>
        </div>

        {/* Override trigger system */}
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-2">
            Simulate Event Trigger Override
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => triggerManualEvent('SWAP')}
              className="px-2.5 py-1 text-[9px] font-mono border border-zinc-800 hover:border-zinc-750 bg-zinc-950 hover:bg-zinc-900 text-amber-400 font-bold rounded cursor-pointer transition-all uppercase"
            >
              USDC Swap
            </button>
            <button
              onClick={() => triggerManualEvent('PROFIT_RECYCLED')}
              className="px-2.5 py-1 text-[9px] font-mono border border-zinc-800 hover:border-zinc-750 bg-zinc-950 hover:bg-zinc-900 text-emerald-400 font-bold rounded cursor-pointer transition-all uppercase"
            >
              Arb Recycle
            </button>
            <button
              onClick={() => triggerManualEvent('CROSS_CHAIN_INFLOW')}
              className="px-2.5 py-1 text-[9px] font-mono border border-zinc-800 hover:border-zinc-750 bg-zinc-950 hover:bg-zinc-900 text-purple-400 font-bold rounded cursor-pointer transition-all uppercase"
            >
              Wormhole RWA
            </button>
            <button
              onClick={() => triggerManualEvent('SECURITY_RED_TEAM')}
              className="px-2.5 py-1 text-[9px] font-mono border border-zinc-800 hover:border-zinc-750 bg-zinc-950 hover:bg-zinc-900 text-rose-400 font-bold rounded cursor-pointer transition-all uppercase"
            >
              Red Team Attack
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
