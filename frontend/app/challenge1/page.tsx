"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ChallengeOne() {
    const [staked, setStaked] = useState(0);
    const [balance, setBalance] = useState(10000);

    const handleStake = () => {
        if (balance >= 1000) {
            setStaked(staked + 1000);
            setBalance(balance - 1000);
        }
    };

    const handleUnstake = () => {
        if (staked >= 1000) {
            setStaked(staked - 1000);
            setBalance(balance + 1000);
        }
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
                    <h1 className="text-4xl font-bold mb-4">Challenge 1: Decentralized Staking</h1>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        Time to go deeper! In this challenge, you'll implement a staking contract where users can lock their CSR tokens to earn rewards (simulated for now).
                    </p>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-blue-500">
                            <h3 className="font-bold text-lg mb-2">Technical Goals</h3>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                                <li>Handle <code>Address</code> and <code>U512</code> types.</li>
                                <li>Implement a <code>balances</code> mapping.</li>
                                <li>Implement a <code>total_staked</code> global variable.</li>
                                <li>Protect against underflows in <code>unstake</code>.</li>
                            </ul>
                        </div>

                        <div className="glass p-6 rounded-2xl">
                            <h3 className="font-bold text-lg mb-2 text-yellow-500">Pro Tip</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Use <code>self.env().caller()</code> to identify the address of the user interaction. <code>U512</code> uses <code>.zero()</code> and <code>.from(x)</code> for initialization.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="space-y-8">
                    <div className="glass p-8 rounded-3xl bg-gradient-to-br from-blue-950/30 to-slate-900/50">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-1">Staked Balance</h3>
                                <div className="text-4xl font-bold text-blue-400">{staked} CSR</div>
                            </div>
                            <div className="text-right">
                                <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-1">Wallet</h3>
                                <div className="text-xl font-medium text-slate-300">{balance} CSR</div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={handleStake}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-900/40"
                            >
                                Stake 1000 CSR
                            </button>
                            <button
                                onClick={handleUnstake}
                                className="w-full py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl font-bold transition-all active:scale-95"
                            >
                                Unstake 1000 CSR
                            </button>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-2xl overflow-hidden">
                        <h3 className="font-bold text-lg mb-4">Contract Logic</h3>
                        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 border-l-4 border-l-yellow-600">
                            <pre className="text-slate-400">
                                {`pub fn stake(&mut self, amount: U512) {
    let caller = self.env().caller();
    // 1. Get current balance
    // 2. Add amount
    // 3. Update total_staked
}`}
                            </pre>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
