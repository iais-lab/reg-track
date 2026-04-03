"use client";
import React, { useState } from 'react';
import { Scale, Newspaper, Lock, ShieldCheck, Construction, Gavel, Globe, ExternalLink } from 'lucide-react';

export default function ConstructionLegalPortal() {
  const [activeTab, setActiveTab] = useState('gazette');

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {/* Executive Header */}
      <nav className="bg-[#0F172A] text-white p-5 flex justify-between items-center border-b-4 border-amber-500 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded">
            <Scale size={24} className="text-[#0F172A]" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">UAE CONSTRUCTION LEGAL PULSE</h1>
            <p className="text-[10px] text-amber-500 font-mono tracking-widest uppercase">Senior Counsel Intelligence Portal</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs text-slate-300 bg-white/5 px-3 py-2 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            SYSTEM STATUS: SYNCED (3D)
          </div>
          <button className="flex items-center gap-2 hover:text-amber-500 transition-colors text-sm font-medium">
            <Lock size={16} /> 
            <span>Secure Access</span>
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto py-10 px-6">
        {/* Jurisdiction Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {['Dubai', 'Abu Dhabi', 'UAE Federal'].map((j) => (
            <div key={j} className="bg-white border border-slate-200 p-4 rounded-lg flex justify-between items-center shadow-sm">
              <span className="font-semibold text-slate-700">{j} Updates</span>
              <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">Active</span>
            </div>
          ))}
        </div>

        {/* Professional Tabs */}
        <div className="flex gap-1 mb-8 bg-slate-200/50 p-1 rounded-xl w-full md:w-fit">
          <button 
            onClick={() => setActiveTab('gazette')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all ${activeTab === 'gazette' ? 'bg-white text-[#0F172A] shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Gavel size={18} /> Official Gazette
          </button>
          <button 
            onClick={() => setActiveTab('news')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all ${activeTab === 'news' ? 'bg-white text-[#0F172A] shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Newspaper size={18} /> News & Commentary
          </button>
        </div>

        {/* Content Display */}
        <div className="space-y-6">
          {activeTab === 'gazette' ? (
            // GAZETTE TAB CONTENT
            <div className="grid gap-6">
              <div className="bg-white border-l-4 border-l-amber-600 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded uppercase">Latest Release</span>
                      <span className="text-slate-400 text-xs font-medium italic underline decoration-amber-500/30">Dubai Jurisdiction</span>
                    </div>
                    <span className="text-slate-400 text-xs">Published: 48h ago</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Administrative Decision No. (45) regarding Project Delay Penalties</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Strict adherence required for new sub-contractor default clauses. This decision impacts the calculation of liquidated damages for infrastructure projects in Dubai South.
                  </p>
                  <div className="flex gap-4 border-t border-slate-50 pt-4">
                    <button className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:underline uppercase tracking-wider">
                      <Globe size={14} /> View AR/EN PDF
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline uppercase tracking-wider">
                      <ShieldCheck size={14} /> Counsel Notes
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-center text-slate-400 text-xs italic">Website auto-updates every 3 days. Last Sync: Today 08:00 GST</p>
            </div>
          ) : (
            // NEWS TAB CONTENT
            <div className="grid gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 flex gap-6">
                <div className="hidden md:block bg-slate-50 p-4 rounded-lg h-fit">
                  <Construction className="text-slate-400" size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[#0F172A] font-black text-[10px] tracking-widest uppercase">Commentary</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-slate-400 text-xs">5 Day Update Cycle</span>
                  </div>
                  <h4 className="text-lg font-bold hover:text-amber-600 cursor-pointer transition-colors">Analyzing the Impact of Recent Arbitration Law Changes on UAE Contractors</h4>
                  <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                    Legal scholars discuss how the new national law affects construction disputes across all seven emirates, specifically addressing cost-recovery mechanisms.
                  </p>
                  <button className="mt-4 text-xs font-bold flex items-center gap-1 text-slate-400 hover:text-[#0F172A]">
                    Source: Global Arbitration Review <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer Disclaimer */}
      <footer className="mt-20 border-t border-slate-200 py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-[11px] max-w-md">
            PROTOTYPE: Internal counsel use only. Data compiled automatically from official government gazettes in Dubai, Abu Dhabi, and UAE Federal sources.
          </p>
          <div className="flex gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            <a href="#" className="hover:text-amber-600">Privacy</a>
            <a href="#" className="hover:text-amber-600">Compliance</a>
            <a href="#" className="hover:text-amber-600">Help Desk</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
