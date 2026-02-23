import React, { useState } from 'react';

function AIChef() {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your AI Chef. I noticed your Almond Milk expires in 3 days. Would you like a diabetic-friendly recipe suggestion?", sender: 'ai' },
    ]);
    const [input, setInput] = useState('');

    const [filters, setFilters] = useState({
        diabetic: false,
        keto: false,
        vegan: false,
        highProtein: false
    });

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Add user message
        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Mock AI response
        setTimeout(() => {
            let responseText = "Based on your pantry ingredients, I suggest a Low-GI Almond Milk Chia Pudding. It perfectly matches your health goals!";

            if (filters.highProtein) {
                responseText = "Let's boost the protein! I suggest a Protein-Packed Almond Milk Smoothie using the whey protein from your pantry.";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'ai' }]);
        }, 1000);
    };

    const toggleFilter = (key) => setFilters({ ...filters, [key]: !filters[key] });

    return (
        <div className="page-content animate-fade-in" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column', paddingBottom: 0 }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                <h2>AI Chef Assistant</h2>

                {/* Advanced Filters UI */}
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', overflowX: 'auto', padding: 'var(--spacing-xs) 0' }}>
                    <button
                        onClick={() => toggleFilter('diabetic')}
                        style={{ background: filters.diabetic ? 'var(--accent-secondary)' : 'var(--bg-secondary)', color: filters.diabetic ? 'white' : 'var(--text-secondary)', border: '1px solid var(--accent-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                    >
                        Diabetic Friendly
                    </button>
                    <button
                        onClick={() => toggleFilter('keto')}
                        style={{ background: filters.keto ? 'var(--accent-secondary)' : 'var(--bg-secondary)', color: filters.keto ? 'white' : 'var(--text-secondary)', border: '1px solid var(--accent-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                    >
                        Keto
                    </button>
                    <button
                        onClick={() => toggleFilter('vegan')}
                        style={{ background: filters.vegan ? 'var(--accent-secondary)' : 'var(--bg-secondary)', color: filters.vegan ? 'white' : 'var(--text-secondary)', border: '1px solid var(--accent-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                    >
                        Vegan
                    </button>
                    <button
                        onClick={() => toggleFilter('highProtein')}
                        style={{ background: filters.highProtein ? 'var(--accent-secondary)' : 'var(--bg-secondary)', color: filters.highProtein ? 'white' : 'var(--text-secondary)', border: '1px solid var(--accent-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.8rem', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                    >
                        High Protein
                    </button>
                </div>
            </div>

            <div className="glass-panel" style={{ flex: 1, borderRadius: 'var(--border-radius-xl) var(--border-radius-xl) 0 0', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderBottom: 'none' }}>

                {/* Chat window */}
                <div style={{ flex: 1, padding: 'var(--spacing-xl)', overflowY: 'auto', background: 'rgba(255,255,255,0.4)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                    {messages.map(msg => (
                        <div
                            key={msg.id}
                            style={{
                                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                background: msg.sender === 'user' ? 'var(--accent-primary)' : 'white',
                                color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                                padding: 'var(--spacing-md) var(--spacing-lg)',
                                borderRadius: msg.sender === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                                maxWidth: '75%',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <p style={{ margin: 0, lineHeight: 1.4 }}>{msg.text}</p>
                        </div>
                    ))}
                </div>

                {/* Input Form */}
                <form onSubmit={handleSend} style={{ padding: 'var(--spacing-md) var(--spacing-xl)', background: 'white', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Ask for recipe swaps or ideas based on your pantry..."
                        style={{ flex: 1, padding: 'var(--spacing-sm) var(--spacing-lg)', borderRadius: 'var(--border-radius-full)', border: '1px solid rgba(0,0,0,0.1)', outline: 'none', background: 'var(--bg-tertiary)', fontSize: '1rem' }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: 'var(--spacing-sm) var(--spacing-xl)', boxShadow: 'none' }}>Send</button>
                </form>

            </div>
        </div>
    );
}

export default AIChef;
