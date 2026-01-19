"use client";

import React from 'react';
import Link from 'next/link';

const ctfs = [
    { id: 1, title: "Overflowing the Bank", difficulty: "Medium", points: 300, locked: false },
    { id: 2, title: "The Door is Ajar", difficulty: "Medium", points: 350, locked: false },
    { id: 3, title: "Casper Reentrancy", difficulty: "Hard", points: 500, locked: false },
];

export default function CTFSection() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
            <Link href="/" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 mb-8 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
            </Link>

            <div className="max-w-4xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                        Capture The Flag (CTF)
                    </h1>
                    <p className="text-slate-400 mt-2">Identify and exploit vulnerabilities in Casper smart contracts.</p>
                </header>

                <div className="grid gap-6">
                    {ctfs.map((ctf) => (
                        <div
                            key={ctf.id}
                            className="glass p-8 rounded-2xl border-l-4 border-l-red-500 hover:bg-slate-900/50 transition-all group flex justify-between items-center"
                        >
                            <div>
                                <h3 className="text-xl font-bold mb-1">{ctf.title}</h3>
                                <div className="flex gap-4 text-sm">
                                    <span className="text-red-400">{ctf.difficulty}</span>
                                    <span className="text-slate-500">•</span>
                                    <span className="text-yellow-400">{ctf.points} XP</span>
                                </div>
                            </div>
                            <button className="px-6 py-2 bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg text-sm font-bold transition-all border border-red-900/50">
                                Start CTF
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-12 p-8 glass rounded-3xl bg-red-950/10 border border-red-950/20">
                    <h3 className="font-bold text-lg mb-4 text-red-500">Security Notice</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        CTF challenges are designed to teach defensive programming. Do not use these techniques for malicious purposes. Each challenge includes a vulnerable contract and a "hacker" test suite that you must pass to claim the flag.
                    </p>
                </div>
            </div>
        </div>
    );
}
