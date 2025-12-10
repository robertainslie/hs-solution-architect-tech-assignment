import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CreditCard, Bot, Settings, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5';
    };

    return (
        <div className="flex h-screen bg-slate-900 text-slate-200 font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col">
                {/* Logo Area */}
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-emerald-500/20 overflow-hidden">
                        <img src="/assets/breezy_logo.jpg" alt="Breezy" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Breezy
                    </span>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-6 space-y-2">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Platform</p>

                    <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive('/')}`}>
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Dashboard</span>
                    </Link>

                    <Link to="/contacts" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive('/contacts')}`}>
                        <Users size={20} />
                        <span className="font-medium">Customers</span>
                    </Link>

                    <Link to="/deals" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive('/deals')}`}>
                        <CreditCard size={20} />
                        <span className="font-medium">Subscriptions</span>
                    </Link>

                    <div className="my-4 border-t border-slate-800/50 mx-2"></div>

                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Intelligence</p>

                    <Link to="/ai-assistant" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive('/ai-assistant')}`}>
                        <Bot size={20} className="text-purple-400" />
                        <span className="font-medium text-purple-100/90 group-hover:text-purple-100">AI Assistant</span>
                    </Link>
                </nav>

                {/* User Profile / Footer */}
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-800">
                        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold ring-2 ring-slate-800">
                            AD
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">Admin User</p>
                            <p className="text-xs text-slate-500 truncate">admin@breezy.io</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-900 relative">
                {/* Top Header */}
                <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-8">
                    <h2 className="text-lg font-semibold text-white capitalize">
                        {location.pathname === '/' ? 'Overview' : location.pathname.substring(1).replace('-', ' ')}
                    </h2>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-white transition-colors">
                            <Settings size={20} />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-8 relative">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-slate-900/0 to-slate-900/0 pointer-events-none"></div>
                    <div className="max-w-7xl mx-auto relative z-0">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Layout;
