import React, { useEffect, useState } from 'react';
import { getContacts, getDealsForContact, createDeal } from '../services/api';
import { Plus, Check, DollarSign, Calendar, Search } from 'lucide-react';

const DealsPage = () => {
    const [contacts, setContacts] = useState([]);
    const [selectedContact, setSelectedContact] = useState(null);
    const [deals, setDeals] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [dealForm, setDealForm] = useState({
        dealname: 'Breezy Premium - Annual',
        amount: '99',
        dealstage: 'closedwon'
    });

    useEffect(() => {
        loadContacts();
    }, []);

    useEffect(() => {
        if (selectedContact) {
            loadDeals(selectedContact.id);
        } else {
            setDeals([]);
        }
    }, [selectedContact]);

    const loadContacts = async () => {
        const data = await getContacts();
        setContacts(data.results || []);
        if (data.results?.length > 0) {
            setSelectedContact(data.results[0]);
        }
    };

    const loadDeals = async (contactId) => {
        setLoading(true);
        try {
            const data = await getDealsForContact(contactId);
            setDeals(data.results || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!selectedContact) return;
            await createDeal(selectedContact.id, dealForm);
            setShowModal(false);
            loadDeals(selectedContact.id);
        } catch (error) {
            console.error(error);
            alert('Failed to create subscription');
        }
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6">
            {/* Sidebar: Contact Selection */}
            <div className="w-1/3 bg-slate-950/50 border border-slate-700/50 rounded-2xl flex flex-col overflow-hidden">
                <div className="p-4 border-b border-slate-700/50 bg-slate-900/50">
                    <h2 className="font-semibold text-slate-300 mb-2">Select Customer</h2>
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-2.5 text-slate-500" />
                        <input type="text" placeholder="Search customers..." className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:ring-1 focus:ring-emerald-500 outline-none" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {contacts.map(contact => (
                        <button
                            key={contact.id}
                            onClick={() => setSelectedContact(contact)}
                            className={`w-full text-left p-3 rounded-lg flex items-center justify-between transition-colors ${selectedContact?.id === contact.id ? 'bg-emerald-500/10 border border-emerald-500/20' : 'hover:bg-slate-800 border border-transparent'}`}
                        >
                            <div>
                                <p className={`font-medium ${selectedContact?.id === contact.id ? 'text-emerald-400' : 'text-slate-300'}`}>
                                    {contact.properties.firstname} {contact.properties.lastname}
                                </p>
                                <p className="text-xs text-slate-500">{contact.properties.email}</p>
                            </div>
                            {selectedContact?.id === contact.id && <div className="w-2 h-2 rounded-full bg-emerald-500"></div>}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main: Deals List */}
            <div className="flex-1 flex flex-col bg-slate-800/20 border border-slate-700/30 rounded-2xl overflow-hidden relative">
                {!selectedContact ? (
                    <div className="flex-1 flex items-center justify-center text-slate-500">Select a customer to view subscriptions</div>
                ) : (
                    <>
                        <div className="p-6 border-b border-slate-700/30 flex justify-between items-center bg-slate-900/30">
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">Subscriptions</h2>
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                    Active for {selectedContact.properties.firstname}
                                </div>
                            </div>
                            <button
                                onClick={() => setShowModal(true)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-lg shadow-emerald-900/20 transition-all"
                            >
                                <Plus size={18} />
                                Add Subscription
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            {loading ? (
                                <div className="text-center py-10 text-slate-500">Syncing with HubSpot...</div>
                            ) : deals.length === 0 ? (
                                <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-xl">
                                    <p className="text-slate-500">No active subscriptions found.</p>
                                    <button onClick={() => setShowModal(true)} className="text-emerald-400 font-medium mt-2 hover:underline">Start a trial</button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {deals.map((deal) => (
                                        <div key={deal.id} className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex items-center justify-between group hover:border-slate-600 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                                    <Check size={24} />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg text-white">{deal.properties.dealname}</h3>
                                                    <div className="flex items-center gap-4 mt-1 text-sm text-slate-400">
                                                        <span className="flex items-center gap-1"><DollarSign size={14} /> ${deal.properties.amount}</span>
                                                        <span className="flex items-center gap-1"><Calendar size={14} /> Stage: {deal.properties.dealstage}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase rounded-full tracking-wider">
                                                Active
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl">
                        <div className="p-6 border-b border-slate-800">
                            <h2 className="text-xl font-bold text-white">Upgrade Subscription</h2>
                            <p className="text-sm text-slate-400">For {selectedContact?.properties.firstname} {selectedContact?.properties.lastname}</p>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Plan Name</label>
                                <select className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white outline-none focus:ring-2 focus:ring-emerald-500"
                                    value={dealForm.dealname} onChange={e => {
                                        const isAnnual = e.target.value.includes('Annual');
                                        setDealForm({
                                            ...dealForm,
                                            dealname: e.target.value,
                                            amount: isAnnual ? '99' : '9.99'
                                        });
                                    }}
                                >
                                    <option>Breezy Premium - Annual Subscription</option>
                                    <option>Breezy Premium - Monthly Subscription</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Amount ($)</label>
                                <input readOnly className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-400 cursor-not-allowed"
                                    value={dealForm.amount} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Deal Stage</label>
                                <input readOnly className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-400 cursor-not-allowed"
                                    value="closedwon" />
                                <p className="text-xs text-slate-500">Automatically set to Closed Won for immediate upgrade.</p>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-emerald-500 text-white font-medium hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">Confirm Upgrade</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DealsPage;
