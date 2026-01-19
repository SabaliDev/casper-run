"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ChallengeThree() {
    const [res_a, setResA] = useState(1000);
    const [res_b, setResB] = useState(1000);

    const k = res_a * res_b;

    const handleSwap = () => {
        // Simplified swap simulation
        const amount_in = 100;
        const new_res_a = res_a + amount_in;
        const new_res_b = k / new_res_a;
        setResA(new_res_a);
        setResB(new_res_b);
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
                    <h1 className="text-4xl font-bold mb-4">Challenge 3: Decentralized Exchange</h1>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        The heart of DeFi. In this challenge, you'll implement a Constant Product AMM (x * y = k).
                    </p>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-cyan-500">
                            <h3 className="font-bold text-lg mb-2">The Formula</h3>
                            <p className="text-sm text-slate-300 font-mono bg-slate-900 p-2 rounded">
                                (x + dx)(y - dy) = x * y
                            </p>
                            <ul className="list-disc list-inside mt-4 space-y-2 text-slate-300 text-sm">
                                <li>Maintain token reserves.</li>
                                <li>Implement <code>add_liquidity</code>.</li>
                                <li>Implement <code>swap</code> entry point.</li>
                                <li>Issue liquidity shares.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="space-y-8">
                    <div className="glass p-8 rounded-3xl bg-slate-900/50">
                        <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-6">Liquidity Pool</h3>

                        <div className="grid grid-cols-2 gap-8 mb-8">
                            <div className="text-center">
                                <div className="text-xs text-slate-500 mb-1 uppercase">Token A</div>
                                <div className="text-2xl font-bold">{Math.round(res_a)}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xs text-slate-500 mb-1 uppercase">Token B</div>
                                <div className="text-2xl font-bold">{Math.round(res_b)}</div>
                            </div>
                        </div>

                        <div className="p-4 bg-slate-950 rounded-xl mb-6 text-center">
                            <div className="text-xs text-slate-500 mb-1">Invariant (k)</div>
                            <div className="text-lg font-mono text-cyan-400">{Math.round(k)}</div>
                        </div>

                        <button
                            onClick={handleSwap}
                            className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-cyan-900/40"
                        >
                            Swap 100 A for B
                        </button>
                    </div>

                    <div className="glass p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-4">Odra Pattern</h3>
                        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 border-l-4 border-l-cyan-600">
                            <pre className="text-slate-400">
                                {`#[odra::module]
pub struct DEX {
    token_a_reserve: Var<U512>,
    token_b_reserve: Var<U512>,
    shares: Mapping<Address, U512>,
}`}
                            </pre>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
