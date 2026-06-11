/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CNFTPosition {
  id: string;
  name: string;
  owner: string;
  depositAmount: number; // in USDC
  nonce: number;
  dataHash: string;
  creatorHash: string;
  isSoulbound: boolean;
  permanentDelegate: string | null;
  recyclingScore: number;
}

export interface MerkleNodeVisual {
  id: string;
  label: string;
  isLeaf: boolean;
  leafIndex?: number;
  hash: string;
  isCanopyCovered: boolean;
  isProofNode: boolean;
  depth: number;
  x: number;
  y: number;
}

export interface JitoTxBlock {
  id: string;
  step: number;
  title: string;
  programId: string;
  description: string;
  status: 'idle' | 'simulating' | 'success' | 'failed';
  actionType: 'borrow' | 'swap' | 'lend' | 'hedge' | 'recycle';
  details: Record<string, any>;
}

export interface AIStrategy {
  id: string;
  name: string;
  version: string;
  description: string;
  profitThreshold: number; // SOL
  priorityFeeBps: number;
  jitoTipPercent: number;
  hedgedRatio: number;
  sharpeRatio: number;
  winRate: number;
  status: 'active' | 'mutating' | 'backtesting' | 'offline';
}

export interface WebhookEventLog {
  id: string;
  timestamp: string;
  type: 'SWAP' | 'MINT_CNFT' | 'CROSS_CHAIN_INFLOW' | 'MUTATION_DEPLOYED' | 'PROFIT_RECYCLED' | 'SECURITY_RED_TEAM';
  message: string;
  payload: Record<string, any>;
}
