"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function ChallengeZero() {
    const [count, setCount] = useState(0);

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
                    <h1 className="text-4xl font-bold mb-4">Challenge 0: The Simple Counter</h1>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                        Welcome to your first Casper challenge! In this challenge, you'll learn the basics of writing a smart contract in Rust using the Odra framework.
                    </p>

                    <div className="space-y-6">
                        <div className="glass p-6 rounded-2xl">
                            <h3 className="font-bold text-lg mb-2 text-blue-400">Your Mission</h3>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                                <li>Initialize a <code>count</code> variable to 0.</li>
                                <li>Implement an <code>increment</code> function.</li>
                                <li>Implement a <code>decrement</code> function (prevent sub-zero).</li>
                                <li>Implement a <code>get_count</code> function.</li>
                            </ul>
                        </div>

                        <div className="glass p-6 rounded-2xl">
                            <h3 className="font-bold text-lg mb-2 text-yellow-500">How to Verify</h3>
                            <p className="text-sm text-slate-400 mb-4">
                                Run the following command in your terminal to check your implementation:
                            </p>
                            <div className="bg-slate-900 p-3 rounded-lg font-mono text-sm border border-slate-800">
                                cargo odra test
                            </div>
                        </div>
                    </div>
                </section>

                <section className="space-y-8">
                    <div className="glass p-8 rounded-3xl text-center flex flex-col items-center justify-center min-h-[300px] animate-glow">
                        <h3 className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-4">Contract State</h3>
                        <div className="text-8xl font-black gradient-text mb-6">
                            {count}
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setCount(Math.max(0, count - 1))}
                                className="w-16 h-16 rounded-2xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-2xl transition-all active:scale-95"
                            >
                                -
                            </button>
                            <button
                                onClick={() => setCount(count + 1)}
                                className="w-16 h-16 rounded-2xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-2xl transition-all active:scale-95 shadow-lg shadow-blue-900/40"
                            >
                                +
                            </button>
                        </div>
                        <p className="mt-8 text-xs text-slate-500 italic">
                            * This is a simulated preview. Deploy your contract to interact with a real Casper node.
                        </p>
                    </div>

                    <div className="glass p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-4">Code Snippet</h3>
                        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800">
                            <pre className="text-blue-300">
                                {`#[odra::module]
impl Counter {
    pub fn increment(&mut self) {
        // Your code here
    }
}`}
                            </pre>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
