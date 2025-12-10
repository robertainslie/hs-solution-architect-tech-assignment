import React from 'react';
import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900/50 to-slate-900 border border-slate-800 p-10">
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-4xl font-bold text-white mb-4">Welcome to Breezy Admin</h1>
                    <p className="text-lg text-slate-300 mb-8">
                        Manage your smart thermostat customers, track subscriptions, and leverage AI insights to drive growth.
                    </p>
                    <div className="flex gap-4">
                        <Link to="/contacts" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-emerald-900/20">
                            Manage Customers <ArrowRight size={18} />
                        </Link>
                        <Link to="/ai-assistant" className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-all border border-slate-700">
                            Try AI Assistant
                        </Link>
                    </div>
                </div>

                {/* Abstract shapes/decoration */}
                <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            </div>

            {/* Stats/Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-4 group-hover:scale-110 transition-transform">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Energy Handling</h3>
                    <p className="text-slate-400 text-sm">Monitor system performance across 1.2k active devices.</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                        <Shield size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Premium Security</h3>
                    <p className="text-slate-400 text-sm">450 active subscriptions for advanced security features.</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                        <Smartphone size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">App Usage</h3>
                    <p className="text-slate-400 text-sm">89% of customers use the mobile app weekly.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
