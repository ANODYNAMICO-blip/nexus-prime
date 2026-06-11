/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Lock, Unlock, BadgeAlert, Plus, ShieldCheck, FileCheck2, Info, Eye } from 'lucide-react';

export default function CNFTSandbox() {
  const [recipient, setRecipient] = useState<string>('9vNKeXp9qR...vS111111');
  const [deposit, setDeposit] = useState<number>(500); // USDC
  const [isSoulbound, setIsSoulbound] = useState<boolean>(true);
  const [nonce, setNonce] = useState<number>(42);
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [mintedNFT, setMintedNFT] = useState<any | null>({
    name: "NEXUS Position #42",
    nonce: 42,
    owner: "9vNKeXp9qRwpFfQLGk48Y6H6L1m9Ytq6uS2S1111111",
    depositAmount: 500,
    dataHash: "7b4749f7e52b22d3eea3d8f8a848b84bc2d1f7ef2ef932ee...",
    creatorHash: "8b923c8e7c2d12ffedd51ab848bc4e3bc314159265bfafb...",
    permanentDelegate: "NEXUSPRIMEVAULTx111111111111111111111111111",
    isSoulbound: true,
  });

  const [activeTab, setActiveTab] = useState<'create' | 'verify'>('create');
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'verifying' | 'verified' | 'failed'>('idle');
  const [verificationFeedback, setVerificationFeedback] = useState<string>('');

  const generateHashes = () => {
    const chars = '0123456789abcdef';
    let data = '';
    let creator = '';
    for (let i = 0; i < 40; i++) {
      data += chars[Math.floor(Math.random() * 16)];
      creator += chars[Math.floor(Math.random() * 16)];
    }
    return {
      dataHash: data + '00000000',
      creatorHash: creator + '00000000',
    };
  };

  const handleMint = (e: React.FormEvent) => {
    e.preventDefault();
    setIsMinting(true);

    setTimeout(() => {
      const hashes = generateHashes();
      const nextNonce = nonce + 1;
      setNonce(nextNonce);

      setMintedNFT({
        name: `NEXUS Position #${nextNonce}`,
        nonce: nextNonce,
        owner: recipient || "9vNKeXp9qRwpFfQLGk48Y6H6L1m9Ytq6uS2S1111111",
        depositAmount: deposit,
        dataHash: hashes.dataHash,
        creatorHash: hashes.creatorHash,
        permanentDelegate: isSoulbound ? "NEXUSPRIMEVAULTx111111111111111111111111111" : null,
        isSoulbound,
      });

      setIsMinting(false);
      setVerifyStatus('idle'); // clear prior verification
    }, 1000);
  };

  const handleVerify = () => {
    setVerifyStatus('verifying');
    setVerificationFeedback('');

    setTimeout(() => {
      if (!mintedNFT) {
        setVerifyStatus('failed');
        return;
      }

      if (mintedNFT.isSoulbound && mintedNFT.permanentDelegate !== "NEXUSPRIMEVAULTx111111111111111111111111111") {
        setVerifyStatus('failed');
        setVerificationFeedback('Verification failed on-chain. Permanent delegate must match the Vault Config PDA.');
      } else {
        setVerifyStatus('verified');
        setVerificationFeedback('On-chain LeafSchema verification successful! Borsh-deserialized preimage matches. Leaf is authentic.');
      }
    }, 1200);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full select-none">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <FileCheck2 className="h-5 w-5 text-cyan-400" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            Bubblegum V2 cNFT Position receipt Sandbox
          </h2>
        </div>
        <div className="flex gap-1.5 bg-zinc-950 p-0.5 rounded border border-zinc-850">
          <button
            onClick={() => setActiveTab('create')}
            className={`px-2 py-0.5 text-[9px] font-mono rounded uppercase cursor-pointer ${
              activeTab === 'create' ? 'bg-zinc-800 text-cyan-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Create Position
          </button>
          <button
            onClick={() => setActiveTab('verify')}
            className={`px-2 py-0.5 text-[9px] font-mono rounded uppercase cursor-pointer ${
              activeTab === 'verify' ? 'bg-zinc-800 text-cyan-400' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Verify On-Chain
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1 items-start">
        {/* Left column: Create Form or Verify tools */}
        <div className="md:col-span-6 bg-zinc-950/60 border border-zinc-850 rounded-lg p-4 h-full flex flex-col justify-between">
          {activeTab === 'create' ? (
            <form onSubmit={handleMint} className="space-y-4 text-xs font-mono">
              <h3 className="font-semibold text-zinc-300 uppercase text-[9px] tracking-wider border-b border-zinc-900 pb-1 flex items-center gap-1">
                Mint cNFT Position Receipt
              </h3>

              <div>
                <label className="text-[10px] text-zinc-500 uppercase block mb-1">
                  Depositor Wallet Pubkey
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={e => setRecipient(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-zinc-200 font-mono text-xs focus:outline-none focus:border-zinc-700"
                  placeholder="9vNKeXp9qRwpFfQLGk48Y6H6..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">
                    Deposit Amount (USDC)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="1000000"
                    value={deposit}
                    onChange={e => setDeposit(parseInt(e.target.value) || 0)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-zinc-200 font-mono text-xs focus:outline-none focus:border-zinc-700"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">
                    Receipt Leaf Nonce
                  </label>
                  <div className="w-full bg-zinc-900/50 border border-zinc-800/80 text-zinc-500 rounded px-2.5 py-1.5">
                    {nonce + 1} (Auto-increment)
                  </div>
                </div>
              </div>

              {/* Soulbound controls */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-md p-3 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isSoulbound ? (
                      <Lock className="h-4 w-4 text-rose-450 text-rose-400" />
                    ) : (
                      <Unlock className="h-4 w-4 text-zinc-400" />
                    )}
                    <div>
                      <h4 className="text-[11px] font-sans font-semibold text-zinc-200">
                        Soulbound receipts Lock
                      </h4>
                      <p className="text-[9px] text-zinc-500">Enable permanent delegate constraints</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSoulbound(!isSoulbound)}
                    className={`px-3 py-1 rounded font-sans text-[10px] font-bold tracking-wide transition-all uppercase cursor-pointer ${
                      isSoulbound
                        ? 'bg-rose-500/10 text-rose-450 text-rose-400 border border-rose-500/20'
                        : 'bg-zinc-805 bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}
                  >
                    {isSoulbound ? 'Active' : 'Disabled'}
                  </button>
                </div>

                {isSoulbound && (
                  <div className="text-[9px] text-zinc-450 leading-normal border-t border-zinc-800/50 pt-2 text-zinc-500">
                    Mints with <span className="text-rose-400">permanentDelegate = Vault PDA</span>. The user cannot transfer this leaf. Only the vault may trigger transfers or burns.
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isMinting}
                className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-black font-sans font-semibold text-xs rounded transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow shadow-cyan-500/25"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{isMinting ? 'Minting Leaf...' : 'Mint Position cNFT'}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-4 text-xs font-mono flex flex-col justify-between h-full">
              <div className="space-y-3">
                <h3 className="font-semibold text-zinc-300 uppercase text-[9px] tracking-wider border-b border-zinc-900 pb-1 flex items-center gap-1">
                  Verify LeafSchema (VerifyLeaf CPI)
                </h3>

                <p className="text-[10px] text-zinc-400 leading-normal">
                  Simulate the on-chain Rust verification logic. We serialize the current cNFT into Borsh schema, hash it with Keccak, retrieve the truncated proof, and verify leaf authenticity.
                </p>

                <div className="space-y-2 bg-zinc-900/50 border border-zinc-850 p-2.5 rounded text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Preimage size:</span>
                    <span className="text-zinc-300">185 bytes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Borsh variant:</span>
                    <span className="text-zinc-300">V2 (Enum discriminator 1)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Proof node count:</span>
                    <span className="text-zinc-300">8 nodes (canopy-truncated)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mt-4">
                <button
                  type="button"
                  onClick={handleVerify}
                  disabled={verifyStatus === 'verifying' || !mintedNFT}
                  className={`w-full py-2 rounded transition-all font-sans font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    !mintedNFT
                      ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                      : 'bg-emerald-500 hover:bg-emerald-600 text-black shadow shadow-emerald-500/25'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verify cNFT Position</span>
                </button>

                {verifyStatus !== 'idle' && (
                  <div className={`p-2.5 rounded border leading-relaxed text-[10px] ${
                    verifyStatus === 'verified'
                      ? 'bg-emerald-500/5 border-emerald-500/25 text-emerald-400'
                      : verifyStatus === 'verifying'
                      ? 'bg-zinc-900 border-zinc-800 text-zinc-400'
                      : 'bg-rose-500/5 border-rose-500/25 text-rose-400'
                  }`}>
                    {verifyStatus === 'verifying' && 'Initiating verify_leaf CPI call on-chain...'}
                    {verifyStatus === 'verified' && verificationFeedback}
                    {verifyStatus === 'failed' && verificationFeedback}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right column: Renders cNFT Position Card (gorgeous 3D glowing look) */}
        <div className="md:col-span-6 flex flex-col items-center justify-center h-full">
          {mintedNFT ? (
            <div className="w-full max-w-[280px]">
              {/* Glowing card */}
              <div className={`relative rounded-xl border p-4 bg-zinc-950 flex flex-col gap-3 shadow-2xl transition-all ${
                mintedNFT.isSoulbound
                  ? 'shadow-rose-950/20 border-rose-500/30'
                  : 'shadow-cyan-950/20 border-cyan-500/30'
              }`}>
                {/* Header info */}
                <div className="flex justify-between items-start border-b border-zinc-900 pb-2">
                  <div>
                    <h4 className="text-zinc-100 font-sans font-bold text-xs">{mintedNFT.name}</h4>
                    <span className="text-[8px] font-mono text-zinc-500 uppercase uppercase">Minted on Solana</span>
                  </div>
                  {mintedNFT.isSoulbound ? (
                    <span className="px-1.5 py-0.5 rounded text-[7px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/30 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Lock className="h-2 w-2" />
                      <span>Soulbound</span>
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.5 rounded text-[7px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Unlock className="h-2 w-2" />
                      <span>Transferable</span>
                    </span>
                  )}
                </div>

                {/* Leaf hashes */}
                <div className="space-y-2 font-mono text-[9px]">
                  <div>
                    <span className="text-zinc-650 block text-zinc-500 uppercase text-[7px]">Data Hash (keccak256)</span>
                    <span className="text-zinc-300 break-all leading-normal bg-zinc-900/80 border border-zinc-850 px-1.5 py-1 rounded block">
                      {mintedNFT.dataHash}
                    </span>
                  </div>

                  <div>
                    <span className="text-zinc-650 block text-zinc-500 uppercase text-[7px]">Creator Hash</span>
                    <span className="text-zinc-300 break-all leading-normal bg-zinc-900/80 border border-zinc-850 px-1.5 py-1 rounded block">
                      {mintedNFT.creatorHash}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <span className="text-zinc-500 block uppercase text-[7px]">Leaf Index</span>
                      <span className="text-zinc-200 font-bold">{mintedNFT.nonce}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 block uppercase text-[7px]">Locked Deposit</span>
                      <span className="text-emerald-400 font-bold font-sans">${mintedNFT.depositAmount} USDC</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-zinc-500 block uppercase text-[7px]">Leaf Owner</span>
                    <span className="text-zinc-450 text-[8px] break-all block truncate text-zinc-400">
                      {mintedNFT.owner}
                    </span>
                  </div>

                  {mintedNFT.permanentDelegate && (
                    <div className="border-t border-rose-950/30 pt-1.5">
                      <span className="text-rose-400 block uppercase text-[7px] font-bold flex items-center gap-0.5">
                        <Lock className="h-2.5 w-2.5" />
                        <span>Permanent Delegate Check</span>
                      </span>
                      <span className="text-zinc-400 text-[8px] break-all block truncate">
                        {mintedNFT.permanentDelegate}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-zinc-500 text-xs text-center border-2 border-dashed border-zinc-800 rounded-lg p-8 w-full max-w-[260px]">
              No cNFT currently minted. Complete the form to generate a leaf.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
