"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ChallengeTwo() {
    const [tokens, setTokens] = useState<number[]>([]);

    const handleMint = () => {
        setTokens([...tokens, tokens.length]);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
            <Link href="/" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 mb-8 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
            </Link>

            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                <section>
                    <h1 className="text-4xl font-bold mb-4">Challenge 2: NFT (Simple Minting)</h1>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        Every blockchain developer needs to know how to mint an NFT. In this challenge, you'll create a basic NFT contract that supports minting and ownership tracking.
                    </p>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-purple-500">
                            <h3 className="font-bold text-lg mb-2">Requirements</h3>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                                <li>Define <code>name</code> and <code>symbol</code>.</li>
                                <li>Implement a <code>mint</code> entry point.</li>
                                <li>Assign ownership of each <code>token_id</code>.</li>
                                <li>Track account balances.</li>
                            </ul>
                        </div>

                        <div className="glass p-6 rounded-2xl">
                            <h3 className="font-bold text-lg mb-2 text-purple-400">Deep Dive</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                NFTs on Casper often follow the <strong>CEP-78</strong> standard. For this challenge, we use a simplified version to understand the core logic of non-fungible tokens.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="space-y-8">
                    <div className="glass p-8 rounded-3xl bg-gradient-to-br from-purple-900/20 to-slate-900/50 min-h-[400px]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold">Your Collection</h3>
                            <button
                                onClick={handleMint}
                                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-bold transition-all"
                            >
                                Mint NFT
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {tokens.length === 0 ? (
                                <div className="col-span-2 py-12 text-center text-slate-600 border-2 border-dashed border-slate-800 rounded-xl">
                                    No NFTs minted yet
                                </div>
                            ) : (
                                tokens.map((id) => (
                                    <div key={id} className="aspect-square glass rounded-xl flex flex-col items-center justify-center border-t-4 border-t-purple-500 animate-in fade-in zoom-in duration-300">
                                        <div className="text-3xl mb-2 text-purple-300">💎</div>
                                        <div className="text-xs font-bold text-slate-500 uppercase">Token #{id}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="glass p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-4">Storage Layout</h3>
                        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 border-l-4 border-l-purple-600">
                            <pre className="text-slate-400">
                                {`#[odra::module]
pub struct SimpleNFT {
    name: Var<String>,
    symbol: Var<String>,
    owners: Mapping<u32, Address>,
    total_supply: Var<u32>,
}`}
                            </pre>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
