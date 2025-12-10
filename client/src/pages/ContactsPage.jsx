import React, { useEffect, useState } from 'react';
import { getContacts, createContact } from '../services/api';
import { Plus, Search, MapPin, Phone, Mail, User } from 'lucide-react';

const ContactsPage = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phone: '',
        address: ''
    });

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            setLoading(true);
            const data = await getContacts();
            setContacts(data.results || []);
        } catch (error) {
            console.error('Failed to fetch contacts', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createContact(formData);
            setShowModal(false);
            setFormData({ firstname: '', lastname: '', email: '', phone: '', address: '' });
            fetchContacts();
        } catch (error) {
            console.error('Failed to create contact', error);
            alert('Error creating contact');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Customers</h1>
                    <p className="text-slate-400 mt-1">Manage your smart home customers</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors font-medium shadow-lg shadow-emerald-500/20"
                >
                    <Plus size={18} />
                    New Customer
                </button>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="text-center py-20 text-slate-500">Loading customers...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {contacts.map((contact) => (
                        <div key={contact.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-all hover:shadow-xl hover:shadow-emerald-900/10 group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 font-bold text-lg ring-2 ring-slate-800 group-hover:ring-emerald-500/30 transition-all">
                                    {contact.properties.firstname?.[0]}{contact.properties.lastname?.[0]}
                                </div>
                                <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded">ID: {contact.id}</span>
                            </div>

                            <h3 className="text-lg font-semibold text-white mb-1">
                                {contact.properties.firstname} {contact.properties.lastname}
                            </h3>

                            <div className="space-y-2 mt-4">
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <Mail size={14} className="text-slate-500" />
                                    <span className="truncate">{contact.properties.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <Phone size={14} className="text-slate-500" />
                                    <span>{contact.properties.phone || 'No phone'}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-slate-400">
                                    <MapPin size={14} className="text-slate-500" />
                                    <span className="truncate">{contact.properties.address || 'No address'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl">
                        <div className="p-6 border-b border-slate-800">
                            <h2 className="text-xl font-bold text-white">New Thermostat Customer</h2>
                            <p className="text-sm text-slate-400">Simulate a new hardware purchase</p>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">First Name</label>
                                    <input required className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                                        value={formData.firstname} onChange={e => setFormData({ ...formData, firstname: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Last Name</label>
                                    <input required className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                                        value={formData.lastname} onChange={e => setFormData({ ...formData, lastname: e.target.value })} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Email</label>
                                <input type="email" required className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Phone</label>
                                <input className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Address</label>
                                <input className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-emerald-500 text-white font-medium hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">Complete Purchase</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactsPage;
