import React from 'react';
import { ShieldCheck, Fingerprint, ScanFace, Lock, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-slate-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="w-full p-6 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-500 p-2 rounded-lg">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">VoteSecure</span>
        </div>
        <div className="flex gap-4">
          <button className="px-5 py-2 text-sm font-medium hover:text-indigo-300 transition-colors">
            Learn More
          </button>
          <button className="px-5 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 rounded-full transition-all shadow-[0_0_15px_rgba(79,70,229,0.5)]">
            Access Portal
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 relative">
        <div className="max-w-4xl space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Phase 1 Beta Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            The Future of <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Democratic Voting
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Experience next-generation electoral integrity with our military-grade facial recognition and biometric security protocols.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <button className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] flex items-center gap-2">
              Initialize Verification
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-full font-semibold transition-all border border-slate-700 hover:border-slate-600">
              View Architecture
            </button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mt-24 mb-12">
          <div className="glass-effect p-8 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-cyan-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <ScanFace className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Facial Biometrics</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              DeepFace AI integration ensures 99.9% accuracy in voter identification, preventing impersonation instantly.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-indigo-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Lock className="text-indigo-400" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">End-to-End Encryption</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your biometric data and vote are cryptographically secured using advanced AES-256 protocols.
            </p>
          </div>

          <div className="glass-effect p-8 rounded-3xl text-left hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-emerald-500/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Fingerprint className="text-emerald-400" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3">Immutable Records</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Powered by PostgreSQL and SQLAlchemy, ensuring every vote is cast, counted, and verified precisely once.
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]"></div>
      </div>
    </div>
  );
};

export default LandingPage;
