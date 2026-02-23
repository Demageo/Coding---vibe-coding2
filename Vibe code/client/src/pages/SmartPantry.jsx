import React, { useState } from 'react';

function SmartPantry() {
    const [items, setItems] = useState([
        { id: 1, name: 'Milk', quantity: 1, unit: 'Liters', category: 'Dairy', expires: '2026-02-24' },
        { id: 2, name: 'Rice (Basmati)', quantity: 5, unit: 'Kg', category: 'Grains', expires: '2027-01-01' },
        { id: 3, name: 'Toor Dal', quantity: 2, unit: 'Kg', category: 'Pantry', expires: '2026-08-15' },
    ]);

    const [newItem, setNewItem] = useState({ name: '', quantity: '', unit: 'pieces', category: 'Pantry' });

    const handleAddItem = (e) => {
        e.preventDefault();
        if (!newItem.name || !newItem.quantity) return;

        setItems([...items, { ...newItem, id: Date.now(), expires: 'TBD' }]);
        setNewItem({ name: '', quantity: '', unit: 'pieces', category: 'Pantry' });
    };

    const handleRemove = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div className="page-content animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                <h2>Smart Pantry</h2>
                <button className="btn-secondary" onClick={() => alert('Barcode camera initialization (Mock)')}>📷 Scan Barcode</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: 'var(--spacing-2xl)' }}>

                {/* Add Item Form */}
                <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', borderRadius: 'var(--border-radius-xl)', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Log New Item</h3>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }} onSubmit={handleAddItem}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>Item Name</label>
                            <input
                                type="text"
                                value={newItem.name}
                                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                style={{ width: '100%', padding: 'var(--spacing-sm)', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(0,0,0,0.1)' }}
                                placeholder="e.g. Tomato, Paneer, Dal"
                                required
                            />
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>Quantity</label>
                                <input
                                    type="number"
                                    value={newItem.quantity}
                                    onChange={e => setNewItem({ ...newItem, quantity: e.target.value })}
                                    style={{ width: '100%', padding: 'var(--spacing-sm)', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(0,0,0,0.1)' }}
                                    min="0.1" step="0.1" required
                                />
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xs)' }}>Unit</label>
                                <select
                                    value={newItem.unit}
                                    onChange={e => setNewItem({ ...newItem, unit: e.target.value })}
                                    style={{ width: '100%', padding: 'var(--spacing-sm)', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(0,0,0,0.1)' }}
                                >
                                    <option value="pieces">Pieces</option>
                                    <option value="Kg">Kg</option>
                                    <option value="Grams">Grams</option>
                                    <option value="Liters">Liters</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary" style={{ marginTop: 'var(--spacing-sm)' }}>Add to Pantry</button>
                    </form>
                </div>

                {/* Inventory List */}
                <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', borderRadius: 'var(--border-radius-xl)' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Current Inventory</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                        {items.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 'var(--spacing-xl)' }}>Your pantry is empty. Start logging items or scan a receipt!</p>
                        ) : (
                            items.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--spacing-md)', background: 'rgba(255,255,255,0.5)', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(0,0,0,0.05)' }}>
                                    <div>
                                        <h4 style={{ margin: 0 }}>{item.name}</h4>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{item.category} • Expires: {item.expires}</span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                        <span style={{ fontWeight: '600', color: 'var(--accent-primary)' }}>{item.quantity} {item.unit}</span>
                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            style={{ color: 'var(--error)', padding: 'var(--spacing-xs) var(--spacing-sm)', borderRadius: 'var(--border-radius-sm)', background: 'rgba(239, 68, 68, 0.1)' }}
                                        >
                                            X
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default SmartPantry;
