import React, { useState, useEffect } from 'react';
import { getContacts, generateAIContent } from '../services/api';
import { Sparkles, Send, Copy, RefreshCw } from 'lucide-react';

const AIAssistantPage = () => {
    const [contacts, setContacts] = useState([]);
    const [selectedContactId, setSelectedContactId] = useState('');
    const [promptType, setPromptType] = useState('welcome');
    const [generatedContent, setGeneratedContent] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const data = await getContacts();
                setContacts(data.results || []);
            } catch (error) {
                console.error("Error fetching contacts:", error);
            }
        };
        fetchContacts();
    }, []);

    const handleGenerate = async () => {
        if (!selectedContactId) return;

        setLoading(true);
        try {
            const contact = contacts.find(c => c.id === selectedContactId);

            let promptText = "";
            if (promptType === 'welcome') {
                promptText = `Draft a warm welcome email for a new customer named ${contact.properties.firstname}. Mention their purchase of a Breezy Smart Thermostat and encourage them to set up their energy saving preferences.`;
            } else if (promptType === 'upsell') {
                promptText = `Draft a persuasive email to ${contact.properties.firstname} suggesting they upgrade to Breezy Premium. Highlight features like AI climate optimization and extended energy analytics.`;
            } else if (promptType === 'support') {
                promptText = `Draft a follow-up email to check if ${contact.properties.firstname} is enjoying their new thermostat. Ask if they need help with installation or connecting to WiFi.`;
            }

            const response = await generateAIContent(promptText, {
                customerName: `${contact.properties.firstname} ${contact.properties.lastname}`,
                customerEmail: contact.properties.email,
                product: "Breezy Smart Thermostat"
            });

            setGeneratedContent(response.result);
        } catch (error) {
            console.error("AI Generation failed:", error);
            setGeneratedContent("Error generating content. Please check your API configuration.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)]">
            {/* Controls */}
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        <Sparkles className="text-purple-400" />
                        AI Assistant
                    </h1>
                    <p className="text-slate-400">Generate personalized communications for your customers instantly.</p>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Select Customer</label>
                        <select
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-purple-500"
                            value={selectedContactId}
                            onChange={(e) => setSelectedContactId(e.target.value)}
                        >
                            <option value="">-- Choose a customer --</option>
                            {contacts.map(c => (
                                <option key={c.id} value={c.id}>
                                    {c.properties.firstname} {c.properties.lastname} ({c.properties.email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Action Type</label>
                        <div className="grid grid-cols-1 gap-3">
                            <button
                                onClick={() => setPromptType('welcome')}
                                className={`p-3 rounded-lg border text-left transition-all ${promptType === 'welcome' ? 'bg-purple-500/20 border-purple-500/50 text-purple-200' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                            >
                                <div className="font-medium">Welcome Email</div>
                                <div className="text-xs opacity-70">Onboard new hardware owners</div>
                            </button>
                            <button
                                onClick={() => setPromptType('upsell')}
                                className={`p-3 rounded-lg border text-left transition-all ${promptType === 'upsell' ? 'bg-purple-500/20 border-purple-500/50 text-purple-200' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                            >
                                <div className="font-medium">Premium Upsell</div>
                                <div className="text-xs opacity-70">Convert to subscription</div>
                            </button>
                            <button
                                onClick={() => setPromptType('support')}
                                className={`p-3 rounded-lg border text-left transition-all ${promptType === 'support' ? 'bg-purple-500/20 border-purple-500/50 text-purple-200' : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'}`}
                            >
                                <div className="font-medium">Check-in / Support</div>
                                <div className="text-xs opacity-70">Post-purchase follow up</div>
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={!selectedContactId || loading}
                        className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 transition-all"
                    >
                        {loading ? <RefreshCw className="animate-spin" /> : <Sparkles size={20} />}
                        {loading ? 'Generating Magic...' : 'Generate Content'}
                    </button>
                </div>
            </div>

            {/* Output */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
                <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-400">Generated Output</span>
                    {generatedContent && (
                        <button className="text-slate-400 hover:text-white flex items-center gap-2 text-xs" onClick={() => navigator.clipboard.writeText(generatedContent)}>
                            <Copy size={14} /> Copy to clipboard
                        </button>
                    )}
                </div>
                <div className="flex-1 p-6 overflow-y-auto font-mono text-sm leading-relaxed text-slate-300">
                    {generatedContent ? (
                        <div className="whitespace-pre-wrap">{generatedContent}</div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
                            <BotIcon />
                            <p>Select a customer and action to generate content.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const BotIcon = () => (
    <svg className="w-16 h-16 opacity-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" y1="16" x2="8" y2="16" />
        <line x1="16" y1="16" x2="16" y2="16" />
    </svg>
);

export default AIAssistantPage;
