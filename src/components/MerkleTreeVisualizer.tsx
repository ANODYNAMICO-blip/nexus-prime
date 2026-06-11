/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Network, Database, Info, Coins, ServerCrash, Cpu } from 'lucide-react';

export default function MerkleTreeVisualizer() {
  const [visualDepth, setVisualDepth] = useState<number>(3); // 3 or 4
  const [canopyDepth, setCanopyDepth] = useState<number>(1); // 0 to visualDepth-1
  const [selectedLeafIndex, setSelectedLeafIndex] = useState<number | null>(2);

  // Settings for real-world limits comparison
  const [selectedRealDepth, setSelectedRealDepth] = useState<number>(20);
  const [selectedRealBuffer, setSelectedRealBuffer] = useState<number>(256);
  const [selectedRealCanopy, setSelectedRealCanopy] = useState<number>(12);

  // Calculate real account size and rent for Solana tree
  const realStats = useMemo(() => {
    // Solana State Compression mathematical approximations
    // size = 12 + 8 * buffer_size + 40 * depth + (2^canopy) * 32 (bytes)
    const baseHeaderSize = 104;
    const pathMemorySize = selectedRealDepth * 256; // estimated based on changelog & max depth
    const canopyNodes = Math.pow(2, selectedRealCanopy);
    const canopySize = canopyNodes * 32;
    const bufferCostAlloc = selectedRealBuffer * 80; // approximate
    const totalSizeBytes = baseHeaderSize + pathMemorySize + canopySize + bufferCostAlloc;

    // Solana standard: 1 byte is approx 0.00000696 SOL (or ~6.96 SOL per MB roughly)
    const rentLamportsPerByte = 6960;
    const rawRentSol = (totalSizeBytes * rentLamportsPerByte) / 1000000000;
    const formattedRent = rawRentSol < 0.001 ? "0.001 SOL" : `${rawRentSol.toFixed(4)} SOL`;

    const capacity = Math.pow(2, selectedRealDepth).toLocaleString();

    return {
      sizeKb: (totalSizeBytes / 1024).toFixed(2),
      rent: formattedRent,
      capacity,
      proofSizeNoCanopy: selectedRealDepth,
      proofSizeWithCanopy: Math.max(0, selectedRealDepth - selectedRealCanopy),
      savedDataBytes: (canopyNodes * 32).toLocaleString(),
    };
  }, [selectedRealDepth, selectedRealBuffer, selectedRealCanopy]);

  // Construct visual tree nodes & coordinate layouts
  const visualNodes = useMemo(() => {
    const nodes: any[] = [];
    const numLeaves = Math.pow(2, visualDepth);
    const spacingX = 40;
    const spacingY = 50;

    // Generate layers from top to bottom
    // Layer 0 is root (1 node), Layer visualDepth is leaves
    for (let layer = 0; layer <= visualDepth; layer++) {
      const numNodesInLayer = Math.pow(2, layer);
      const layerY = layer * spacingY + 30;

      // Canopy cover check: Node is covered by canopy if it is in the top 'canopyDepth' layers of the tree
      // Bubblegum canopy starts from the ROOT down (top-down caching)
      // If canopy is 1, root (layer 0) is cached. If canopy is 2, layers 0 and 1 are cached.
      const isLayerCanopyCovered = layer < canopyDepth;

      for (let i = 0; i < numNodesInLayer; i++) {
        const id = `l${layer}-n${i}`;
        // Calculate centered X coordinate based on spacing
        const totalWidth = (numLeaves - 1) * spacingX;
        const widthForLayer = (numNodesInLayer - 1) * (totalWidth / Math.max(1, numNodesInLayer - 1));
        const offsetX = (totalWidth - widthForLayer) / 2;
        const nodeX = offsetX + i * (totalWidth / Math.max(1, numNodesInLayer - 1 || 1)) + 24;

        // Check if this node is part of the absolute proof path for the selected leaf
        // For a selected leaf `selectedLeafIndex`, its lineage (siblings) are needed for proof
        let isProof = false;
        let isTarget = false;

        if (selectedLeafIndex !== null) {
          const selectedId = `l${visualDepth}-n${selectedLeafIndex}`;
          if (id === selectedId) {
            isTarget = true;
          } else {
            // Find proof path
            let currentIdx = selectedLeafIndex;
            for (let d = visualDepth; d > 0; d--) {
              const siblingIdx = currentIdx % 2 === 0 ? currentIdx + 1 : currentIdx - 1;
              const parentIdx = Math.floor(currentIdx / 2);

              if (layer === d && i === siblingIdx) {
                isProof = true;
              }
              currentIdx = parentIdx;
            }
          }
        }

        // Generate a pseudo-hash for style points
        const pseudoHash = `0x${((i + layer * 17 + 101) * 31415)
          .toString(16)
          .substring(0, 4)}...${((i * 49 + layer * 2) * 2718)
          .toString(16)
          .substring(0, 4)}`
          .toUpperCase();

        nodes.push({
          id,
          layer,
          index: i,
          x: nodeX,
          y: layerY,
          isCanopyCovered: isLayerCanopyCovered,
          isProofNode: isProof,
          isTargetNode: isTarget,
          hash: pseudoHash,
        });
      }
    }

    return nodes;
  }, [visualDepth, canopyDepth, selectedLeafIndex]);

  // Generate connection paths (lines between parent and child nodes)
  const connectionPaths = useMemo(() => {
    const paths: any[] = [];
    visualNodes.forEach(node => {
      if (node.layer < visualDepth) {
        // Parent of Layer L, index I is at coordinates
        // Left child: Layer L+1, index 2*I
        // Right child: Layer L+1, index 2*I+1
        const leftChild = visualNodes.find(n => n.layer === node.layer + 1 && n.index === node.index * 2);
        const rightChild = visualNodes.find(n => n.layer === node.layer + 1 && n.index === node.index * 2 + 1);

        if (leftChild) {
          paths.push({ from: node, to: leftChild });
        }
        if (rightChild) {
          paths.push({ from: node, to: rightChild });
        }
      }
    });
    return paths;
  }, [visualNodes, visualDepth]);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Network className="h-5 w-5 text-emerald-400" />
          <h2 className="text-sm font-semibold tracking-tight text-white font-sans">
            Bubblegum V2 Merkle Tree Visualization
          </h2>
        </div>
        <span className="text-[10px] bg-zinc-800 text-zinc-400 border border-zinc-700 px-2 py-0.5 rounded font-mono uppercase">
          Canopy Sandbox
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-[440px]">
        {/* Interactive canvas / rendering */}
        <div className="lg:col-span-8 bg-black/50 border border-zinc-800 rounded-lg flex flex-col items-center justify-center p-3 relative overflow-auto">
          <div className="absolute top-3 left-3 text-[10px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full" />
            <span>Cyan: On-Chain Canopy</span>
            <span className="h-1.5 w-1.5 bg-orange-400 rounded-full ml-2" />
            <span>Orange: Client Proof Nodes</span>
          </div>

          <div className="min-w-[500px]">
            {/* SVG Tree */}
            <svg
              width="540"
              height="280"
              viewBox="0 0 540 280"
              className="mx-auto"
            >
              {/* Draw connected lines */}
              {connectionPaths.map((path, idx) => {
                // Determine line color
                let strokeColor = 'rgba(63, 63, 70, 0.4)'; // Zinc-700
                let strokeWidth = 1.2;

                if (path.from.isCanopyCovered && path.to.isCanopyCovered) {
                  strokeColor = 'rgba(34, 211, 238, 0.25)'; // Canopy soft line
                  strokeWidth = 1.5;
                } else if (path.from.isProofNode || path.to.isProofNode) {
                  strokeColor = 'rgba(251, 146, 60, 0.3)'; // Sibling proof pathway
                  strokeWidth = 1.5;
                }

                return (
                  <line
                    key={idx}
                    x1={path.from.x}
                    y1={path.from.y}
                    x2={path.to.x}
                    y2={path.to.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                  />
                );
              })}

              {/* Draw Nodes */}
              {visualNodes.map(node => {
                let borderStroke = '#3f3f46'; // Zinc-700
                let nodeBg = '#18181b'; // Zinc-900
                let textColor = '#a1a1aa'; // Zinc-400
                let strokeWidth = 1;

                if (node.isCanopyCovered) {
                  borderStroke = '#22d3ee'; // Cyan neon
                  nodeBg = '#0c4a6e'; // Light cyan-950
                  textColor = '#e0f2fe';
                  strokeWidth = 1.5;
                }
                if (node.isProofNode) {
                  borderStroke = '#fb923c'; // Orange neon
                  nodeBg = '#7c2d12'; // Orange-950
                  textColor = '#ffedd5';
                  strokeWidth = 1.5;
                }
                if (node.isTargetNode) {
                  borderStroke = '#10b981'; // Emerald target leaf
                  nodeBg = '#064e3b';
                  textColor = '#d1fae5';
                  strokeWidth = 2;
                }

                const isLeaf = node.layer === visualDepth;

                return (
                  <g
                    key={node.id}
                    className="cursor-pointer group"
                    onClick={() => {
                      if (isLeaf) {
                        setSelectedLeafIndex(node.index);
                      }
                    }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isLeaf ? 8 : 7}
                      fill={nodeBg}
                      stroke={borderStroke}
                      strokeWidth={strokeWidth}
                    />
                    <title>{`ID: ${node.id}\nHash: ${node.hash}\nStatus: ${
                      node.isCanopyCovered
                        ? 'Cached On-Chain (Canopy)'
                        : node.isProofNode
                        ? 'Proof Sibling (Client Submits)'
                        : 'Stored in Ledger'
                    }`}</title>
                    {isLeaf && (
                      <text
                        x={node.x}
                        y={node.y + 3}
                        fontSize="7"
                        fontFamily="monospace"
                        textAnchor="middle"
                        fill={textColor}
                        fontWeight="bold"
                      >
                        {node.index}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <p className="text-[10px] text-zinc-500 font-mono mt-4 text-center">
            Click on a numbered leaf node (0 - {Math.pow(2, visualDepth) - 1}) to trace its Merkle lineage and see the required client proof hashes.
          </p>
        </div>

        {/* Configuration Panel and Space Limits calculation */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="bg-zinc-950/60 border border-zinc-800 rounded-lg p-3 text-xs flex flex-col gap-3">
            <h3 className="font-semibold text-zinc-200 font-mono flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-cyan-400" />
              Real-World Account Limits (V2)
            </h3>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase flex justify-between mb-1">
                <span>Max Depth</span>
                <span className="text-zinc-300 font-bold">{selectedRealDepth}</span>
              </label>
              <input
                type="range"
                min="14"
                max="30"
                step="2" // In Solana, valid depth/buffer pairs typically align
                value={selectedRealDepth}
                onChange={e => {
                  const d = parseInt(e.target.value);
                  setSelectedRealDepth(d);
                  if (selectedRealCanopy >= d) {
                    setSelectedRealCanopy(d - 1);
                  }
                }}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase flex justify-between mb-1">
                <span>Max Buffer Size (Concurrency)</span>
                <span className="text-zinc-300 font-bold">{selectedRealBuffer}</span>
              </label>
              <select
                value={selectedRealBuffer}
                onChange={e => setSelectedRealBuffer(parseInt(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-zinc-200 font-mono text-xs focus:outline-none focus:border-zinc-700"
              >
                <option value="8">8 (Extremely Simple)</option>
                <option value="64">64 (Regular)</option>
                <option value="256">256 (Default High Concurrency)</option>
                <option value="512">512 (Institutional)</option>
                <option value="1024">1024 (Ecosystem Aggressive)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-mono text-zinc-500 uppercase flex justify-between mb-1">
                <span>Canopy Depth</span>
                <span className="text-zinc-300 font-bold">{selectedRealCanopy}</span>
              </label>
              <input
                type="range"
                min="0"
                max={Math.min(17, selectedRealDepth - 1)}
                value={selectedRealCanopy}
                onChange={e => setSelectedRealCanopy(parseInt(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            <div className="border-t border-zinc-800/80 pt-2 flex flex-col gap-1.5 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-zinc-500">Tree Capacity:</span>
                <span className="text-zinc-300 font-bold">{realStats.capacity} cNFTs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">On-Chain Account Size:</span>
                <span className="text-zinc-300">{realStats.sizeKb} KB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Exempt Rent (Est.):</span>
                <span className="text-emerald-400 font-bold">{realStats.rent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Default Proof Size:</span>
                <span className="text-orange-400">{realStats.proofSizeNoCanopy} hashes ({(realStats.proofSizeNoCanopy * 32)} B)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Truncated Proof (Canopy):</span>
                <span className="text-cyan-400 font-bold">
                  {realStats.proofSizeWithCanopy} hashes ({(realStats.proofSizeWithCanopy * 32)} B)
                </span>
              </div>
              <p className="text-[9px] text-zinc-500 leading-normal mt-1 text-center bg-zinc-900 border border-zinc-800 px-2 py-1 rounded">
                Canopy caching saves <span className="text-cyan-400 font-bold">{realStats.savedDataBytes} bytes</span> of client execution traffic.
              </p>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs flex flex-col gap-1.5 h-full">
            <span className="text-[10px] font-mono text-zinc-500 uppercase flex items-center gap-1">
              <Info className="h-3.5 w-3.5 text-zinc-400" />
              Bubblegum V2 Rules
            </span>
            <div className="space-y-1 text-zinc-400 font-serif leading-relaxed text-[11px]">
              <p>
                <strong>Concurrent Tree:</strong> Proof invalidation is bypassed by keeping a sliding window of recent roots. Multiple slots can overlap safely!
              </p>
              <p className="mt-1">
                <strong>Permanent Delegate:</strong> Setting a designated delegate locks the leaf, enabling perfect <strong>Soulbound Receipts</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
