"use client";

import React from 'react';
import Link from 'next/link';

const challenges = [
  { id: 0, title: "The Simple Counter", level: "Beginner", points: 100, solved: false },
  { id: 1, title: "Decentralized Staking", level: "Intermediate", points: 250, solved: false },
  { id: 2, title: "CEP-18 Token", level: "Intermediate", points: 300, solved: false },
  { id: 3, title: "CEP-78 NFT", level: "Advanced", points: 400, solved: false },
  { id: 4, title: "Constant Product DEX", level: "Expert", points: 500, solved: false },
  { id: 5, title: "Prediction Market", level: "Expert", points: 600, solved: false },
];

export default function SpeedrunDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Speedrun Casper
          </h1>
          <p className="text-slate-400 mt-2">Master the Casper Blockchain through hands-on challenges.</p>
        </div>
        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all shadow-lg shadow-blue-900/20">
          Connect Wallet
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
              Learning Path
            </h2>
            <div className="grid gap-4">
              {challenges.map((challenge) => (
                <Link
                  key={challenge.id}
                  href={challenge.id === 0 ? "/challenge0" : challenge.id === 1 ? "/challenge1" : challenge.id === 2 ? "/challenge2" : challenge.id === 3 ? "/challenge3" : challenge.id === 4 ? "/challenge4" : "#"}
                  className="glass p-6 rounded-xl hover:bg-slate-900/50 transition-all cursor-pointer group flex justify-between items-center"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center font-bold text-xl text-slate-400 group-hover:border-blue-500 group-hover:text-blue-400 transition-colors">
                      {challenge.id}
                    </div>
                    <div>
                      <h3 className="text-xl font-medium">{challenge.title}</h3>
                      <div className="flex gap-4 mt-1 text-sm">
                        <span className="text-blue-400">{challenge.level}</span>
                        <span className="text-slate-500">•</span>
                        <span className="text-yellow-400">{challenge.points} XP</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-slate-600 group-hover:text-blue-500 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-red-500 rounded-full"></span>
              Capture The Flag
            </h2>
            <Link
              href="/ctf"
              className="block p-12 border-2 border-dashed border-slate-800 rounded-2xl text-center bg-slate-900/20 hover:bg-red-950/5 hover:border-red-900/30 transition-all group"
            >
              <div className="text-red-500 mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-300">Enter CTF Zone</h3>
              <p className="text-slate-500 max-w-md mx-auto">Master Casper security by exploiting vulnerable contracts and learning defensive patterns.</p>
            </Link>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-lg font-bold mb-4">Your Progress</h3>
            <div className="space-y-4">
              <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[0%] transition-all duration-1000"></div>
              </div>
              <p className="text-sm text-slate-400 flex justify-between">
                <span>0/6 Completed</span>
                <span>0 XP Total</span>
              </p>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-transparent">
            <h3 className="text-lg font-bold mb-2">Getting Started</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Clone the boilerplate repository and start with Challenge 0. Run <code>cargo odra test</code> to verify your implementation.
            </p>
            <button className="w-full mt-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-medium transition-colors">
              Read Documentation
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
