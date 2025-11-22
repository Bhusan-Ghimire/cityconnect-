import React from 'react';
import { MessageCircle, Heart, Sparkles } from 'lucide-react';

const Home = () => {
    return (
        <>
            <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
           opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
                {/* Navbar */}
                <nav className="bg-slate-800/50 border-b border-cyan-500/20 backdrop-blur-sm px-6 py-4 sticky top-0 z-50">
                    <div className="container mx-auto flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                                CityConnect
                            </span>
                        </div>
                        <div className="flex gap-4">
                            <a
                                href="/login"
                                className="px-6 py-2 rounded-lg font-bold text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all"
                            >
                                Log In
                            </a>
                            <a
                                href="/register"
                                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold hover:from-cyan-400 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/20"
                            >
                                Join Us
                            </a>
                        </div>
                    </div>
                </nav>

                {/* Hero */}
                <header className="container mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold text-sm mb-6 animate-[fadeIn_0.6s_ease-out]">
                            #BetterTogether
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black leading-none mb-6 animate-[slideUp_0.8s_ease-out_0.2s_both]">
                            Let's fix our <br />
                            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                community.
                            </span>
                        </h1>
                        <p className="text-xl text-slate-300 mb-8 font-medium leading-relaxed animate-[fadeIn_0.8s_ease-out_0.4s_both]">
                            See a pothole? Streetlight out? Post it here. Your neighbors vote it up, and the Mayor gets it done.
                        </p>
                        <div className="flex gap-4 animate-[fadeIn_0.8s_ease-out_0.6s_both]">
                            <a
                                href="/login"
                                className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-lg shadow-lg shadow-cyan-500/30 hover:from-cyan-400 hover:to-purple-500 transition-all"
                            >
                                Post a Problem
                            </a>
                        </div>
                    </div>

                    {/* Mock Cards with Tilt Effect */}
                    <div className="relative animate-[fadeIn_1s_ease-out_0.5s_both]">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl opacity-50 -z-10" />
                        <div className="grid gap-4 rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                            {/* Card 1 */}
                            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-cyan-500/30 p-6 rounded-2xl shadow-xl hover:shadow-cyan-500/20 hover:border-cyan-400/50 transition-all">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xl">
                                        👨‍🦳
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Mr. Henderson</div>
                                        <div className="text-xs text-slate-400">2 hours ago</div>
                                    </div>
                                </div>
                                <p className="font-medium text-slate-200 mb-4">
                                    The park bench on 4th street is broken again. Can we fix it?
                                </p>
                                <div className="flex gap-4 text-sm font-bold">
                                    <span className="flex items-center gap-1 text-pink-400">
                                        <Heart className="w-4 h-4 fill-current" /> 24
                                    </span>
                                    <span className="flex items-center gap-1 text-slate-400">
                                        <MessageCircle className="w-4 h-4" /> 5
                                    </span>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 p-6 rounded-2xl shadow-xl translate-x-8 hover:shadow-purple-500/20 hover:border-purple-400/50 transition-all">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-xl">
                                        👩‍🎓
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Sarah Jenkins</div>
                                        <div className="text-xs text-slate-400">5 hours ago</div>
                                    </div>
                                </div>
                                <p className="font-medium text-slate-200 mb-4">
                                    We need a crosswalk near the elementary school!
                                </p>
                                <div className="flex gap-4 text-sm font-bold">
                                    <span className="flex items-center gap-1 text-pink-400">
                                        <Heart className="w-4 h-4 fill-current" /> 156
                                    </span>
                                    <span className="flex items-center gap-1 text-slate-400">
                                        <MessageCircle className="w-4 h-4" /> 42
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Footer */}
                <footer className="border-t border-cyan-500/20 py-8 mt-16">
                    <div className="container mx-auto px-6 text-center text-slate-400 text-sm">
                        <p>Empowering communities to create positive change together.</p>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default Home;
