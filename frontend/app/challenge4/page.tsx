"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ChallengeFour() {
    const [yesVotes, setYesVotes] = useState(500);
    const [noVotes, setNoVotes] = useState(300);

    const total = yesVotes + noVotes;
    const yesPercent = total > 0 ? (yesVotes / total) * 100 : 50;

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
                    <h1 className="text-4xl font-bold mb-4">Challenge 4: Prediction Market</h1>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        Predict the future! In this challenge, you'll build a binary outcome market where users bet on a "Yes" or "No" result.
                    </p>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-emerald-500">
                            <h3 className="font-bold text-lg mb-2">Market Logic</h3>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                                <li>Handle multiple entry points (<code>place_bet</code>, <code>resolve</code>).</li>
                                <li>Track cumulative votes for each outcome.</li>
                                <li>Store individual bets in a <code>Mapping</code>.</li>
                                <li>Implement outcome resolution.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="space-y-8">
                    <div className="glass p-8 rounded-3xl bg-slate-900/50">
                        <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-8">Current Market Odds</h3>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-bold text-emerald-400">YES</span>
                                    <span className="text-sm text-slate-400">{Math.round(yesPercent)}% ({yesVotes} CSR)</span>
                                </div>
                                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 transition-all duration-1000" style={{ width: `${yesPercent}%` }}></div>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-bold text-red-400">NO</span>
                                    <span className="text-sm text-slate-400">{Math.round(100 - yesPercent)}% ({noVotes} CSR)</span>
                                </div>
                                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-red-500 transition-all duration-1000" style={{ width: `${100 - yesPercent}%` }}></div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-12">
                            <button
                                onClick={() => setYesVotes(yesVotes + 100)}
                                className="py-4 bg-emerald-600 hover:bg-emerald-500 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-emerald-900/40"
                            >
                                Bet YES
                            </button>
                            <button
                                onClick={() => setNoVotes(noVotes + 100)}
                                className="py-4 bg-red-600 hover:bg-red-500 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-red-900/40"
                            >
                                Bet NO
                            </button>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-4">Event Logging</h3>
                        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 border-l-4 border-l-emerald-600">
                            <pre className="text-slate-400">
                                {`#[odra::event]
pub struct BetPlaced {
    pub player: Address,
    pub amount: U512,
    pub is_yes: bool,
}`}
                            </pre>
                        </div>
                    </div>
                </section >
            </div >
        </div >
    );
}
