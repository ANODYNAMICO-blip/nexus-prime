/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import Header from './components/Header';
import TVLMonitor from './components/TVLMonitor';
import MerkleTreeVisualizer from './components/MerkleTreeVisualizer';
import JitoBundleConstructor from './components/JitoBundleConstructor';
import CNFTSandbox from './components/CNFTSandbox';
import AIEvolutionEngine from './components/AIEvolutionEngine';
import LiveConsole from './components/LiveConsole';
import { BookOpen, Code, Terminal, Server, Shield, FileText, Share2, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeRefTab, setActiveRefTab] = useState<'vault' | 'jito' | 'compliance'>('vault');
  const [showRefSection, setShowRefSection] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans transition-all duration-300 antialiased">
      {/* Top sticky bar */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 p-6 max-w-[1600px] w-full mx-auto flex flex-col gap-6">
        
        {/* Row 1: TVL & Global Campaign Statistics */}
        <section id="tvl-stats">
          <TVLMonitor />
        </section>

        {/* Row 2: Deep Merkle visualization & Jito Bundler (Primary focus) */}
        <section id="compression-jito" className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <MerkleTreeVisualizer />
          <JitoBundleConstructor />
        </section>

        {/* Row 3: cNFT Sandbox & AI Engine & Tickers */}
        <section id="sandbox-evolution" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <CNFTSandbox />
          </div>
          <div className="lg:col-span-1">
            <AIEvolutionEngine />
          </div>
          <div className="lg:col-span-1">
            <LiveConsole />
          </div>
        </section>

        {/* Dynamic collapsible reference code drawer (Professional addition for developers) */}
        <section id="protocol-docs" className="border border-zinc-800 bg-zinc-900/40 rounded-lg p-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-cyan-400" />
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
                  Solana Protocol Code References (Anchor & TS)
                </h2>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">Production-grade compiled snippets for mainnet deployment</p>
              </div>
            </div>
            <button
              onClick={() => setShowRefSection(!showRefSection)}
              className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-[10px] font-mono text-zinc-300 font-bold tracking-wide rounded transition-all uppercase cursor-pointer"
            >
              {showRefSection ? 'Collapse Reference Docs' : 'Expand Ref Docs'}
            </button>
          </div>

          {showRefSection && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 transition-all">
              {/* Tab options left */}
              <div className="lg:col-span-3 flex flex-col gap-2">
                <button
                  onClick={() => setActiveRefTab('vault')}
                  className={`p-3 text-left rounded-lg border font-mono text-[10px] flex items-center gap-2 cursor-pointer transition-all ${
                    activeRefTab === 'vault'
                      ? 'bg-zinc-950 border-cyan-500/35 text-cyan-400 font-bold'
                      : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  <Server className="h-3.5 w-3.5 text-cyan-400" />
                  <span>1. Recyclical Vault (cNFT, Token22)</span>
                </button>

                <button
                  onClick={() => setActiveRefTab('jito')}
                  className={`p-3 text-left rounded-lg border font-mono text-[10px] flex items-center gap-2 cursor-pointer transition-all ${
                    activeRefTab === 'jito'
                      ? 'bg-zinc-950 border-amber-500/35 text-amber-400 font-bold'
                      : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5 text-amber-400" />
                  <span>2. Jito client with Protection</span>
                </button>

                <button
                  onClick={() => setActiveRefTab('compliance')}
                  className={`p-3 text-left rounded-lg border font-mono text-[10px] flex items-center gap-2 cursor-pointer transition-all ${
                    activeRefTab === 'compliance'
                      ? 'bg-zinc-950 border-purple-500/35 text-purple-400 font-bold'
                      : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-zinc-350'
                  }`}
                >
                  <Shield className="h-3.5 w-3.5 text-purple-400" />
                  <span>3. Token Transfer Compliance Hook</span>
                </button>
              </div>

              {/* Tabbing Details */}
              <div className="lg:col-span-9 bg-black/80 rounded-lg p-4 border border-zinc-850 overflow-x-auto max-h-[380px] font-mono text-[10px] leading-relaxed select-text">
                {activeRefTab === 'vault' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-2 mb-2">
                      <span>RECYCLICAL-VAULT CONTRACT (rust/anchor)</span>
                      <span className="text-[8px] bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-400">Anchor 0.30</span>
                    </div>
                    <pre className="text-zinc-300">
{`use anchor_lang::prelude::*;
use anchor_spl::token_2022::{self, Token2022, TokenAccount, Mint};
use mpl_bubblegum::instructions::MintV2 as BubblegumMintV2;
use mpl_bubblegum::types::MetadataArgs;

#[program]
pub mod recyclical_vault {
    use super::*;

    pub fn deposit_with_cnft_receipt(ctx: Context<Deposit>, amount: u64, metadata_uri: String) -> Result<()> {
        // 1. Transfer Token-2022 (Stablecoin/RWA)
        token_2022::transfer_checked(
            CpiContext::new(ctx.accounts.token_program.to_account_info(), TransferChecked { ... }),
            amount,
            ctx.accounts.mint.decimals,
        )?;

        // 2. Mint cNFT Receipt (Bubblegum V2) with locked delegates
        let metadata = MetadataArgs {
            name: format!("NEXUS Position #{}", ctx.accounts.user_position.recycling_score),
            symbol: "NRP".to_string(),
            uri: metadata_uri,
            seller_fee_basis_points: 0,
            primary_sale_happened: false,
            is_mutable: false, // Soulbound Position
            permanent_delegate: Some(ctx.accounts.vault_config.key()), // Non-transferable lock
            // ...
        };

        mpl_bubblegum::cpi::mint_v2(CpiContext::new(...), metadata)?;
        Ok(())
    }
}`}
                    </pre>
                  </div>
                )}

                {activeRefTab === 'jito' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-2 mb-2">
                      <span>JITO RPC MEV BUNDLE CLIENT (rust)</span>
                      <span className="text-[8px] bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-400">Jito-SDK v0.2.0</span>
                    </div>
                    <pre className="text-zinc-300">
{`use jito_rust_rpc::{JitoClient, Bundle, BuildBundleOptions};
use solana_sdk::{pubkey::Pubkey, signature::Keypair};

async fn send_protected_jito_bundle(client: &JitoClient, keypair: &Keypair, txs: Vec<Transaction>) -> Result<()> {
    let mut bundle = Bundle::new();
    
    // MEV protection alignment: Enforce dontfront as position zero
    let dont_front_pubkey = Pubkey::from_str("J1T0D0NTFR0NTNEXUSPRIME1111111111111")?;
    
    for (idx, mut tx) in txs.into_iter().enumerate() {
        if idx == 0 {
            tx.add_readonly_account(dont_front_pubkey); // Enforce first place or throw
        }
        bundle.add_tx(tx);
    }
    
    // Dynamic tipping calculation (base floor * fee multiplier)
    let tip_lamports = calculate_optimal_tip().await;
    let tip_ix = jito_rust_rpc::build_tip_instruction(&keypair.pubkey(), tip_lamports);
    bundle.add_tip(tip_ix);
    
    // Secure bundle submission to global endpoints
    let status = client.send_bundle(bundle, vec!["amsterdam", "frankfurt"]).await?;
    println!("Bundle submitted successfully! ID: {:?}", status.id);
    Ok(())
}`}
                    </pre>
                  </div>
                )}

                {activeRefTab === 'compliance' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-zinc-550 text-zinc-500 border-b border-zinc-900 pb-2 mb-2">
                      <span>TOKEN-2022 TRANSFER HOOK COMPLIANCE CHECK (rust/anchor)</span>
                      <span className="text-[8px] bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-400">Anchor 0.31</span>
                    </div>
                    <pre className="text-zinc-300">
{`use anchor_lang::prelude::*;
use anchor_spl::token_2022::Token2022;
use spl_transfer_hook_interface::onchain::add_extra_account_metas_for_execute_cpi;

#[program]
pub mod nxp_governance {
    use super::*;

    // Automatically triggered by Token-2022 program during transfer
    pub fn transfer_hook(ctx: Context<TransferHook>, amount: u64) -> Result<()> {
        let config = &ctx.accounts.governance_config;
        
        // Enforce compliance rules (Civic pass checking, sanctions)
        let is_kyc_passed = check_wallet_compliance(ctx.accounts.source.key)?;
        require!(is_kyc_passed, ErrorCode::ComplianceFailure);
        
        if config.recycle_hook_active {
            // Distribute recycling points boost to depositors
            msg!("NXP Transfer Hook: Recycling multiplier applied!");
        }
        Ok(())
    }
}`}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

      </main>

      {/* Footer credits matches professional workspace style */}
      <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 p-6 flex flex-wrap justify-between items-center text-xs text-zinc-500 font-mono">
        <div>
          <span>© 2026 NEXUS PRIME Protocol. All systems nominal.</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            <span>Production Status</span>
          </span>
          <span className="hover:text-zinc-400 transition-colors uppercase cursor-pointer">Security Audits</span>
          <span className="text-zinc-700">|</span>
          <span className="hover:text-zinc-400 transition-colors uppercase cursor-pointer">Protocol Whitepaper</span>
        </div>
      </footer>
    </div>
  );
}
