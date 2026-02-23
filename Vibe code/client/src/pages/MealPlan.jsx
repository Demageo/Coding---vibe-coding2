import React, { useState } from 'react';

function MealPlan() {
    const [selectedDay, setSelectedDay] = useState('Monday');

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Mock data for one day
    const dailyMeals = {
        Breakfast: { name: 'Masala Oats', calories: 350, time: '30 mins', score: 98 },
        Lunch: { name: 'Dal Tadka with Jeera Rice', calories: 550, time: '45 mins', score: 95 },
        Snack: { name: 'Roasted Makhana', calories: 150, time: '5 mins', score: 100 },
        Dinner: { name: 'Palak Paneer & Roti', calories: 450, time: '40 mins', score: 92 },
    };

    return (
        <div className="page-content animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                <h2>Weekly Meal Planner</h2>
                <button className="btn-primary">Generate New Plan</button>
            </div>

            {/* Day Selector Navigation */}
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', overflowX: 'auto', paddingBottom: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                {days.map(day => (
                    <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        style={{
                            padding: 'var(--spacing-sm) var(--spacing-lg)',
                            borderRadius: 'var(--border-radius-full)',
                            fontWeight: '600',
                            whiteSpace: 'nowrap',
                            background: selectedDay === day ? 'var(--accent-primary)' : 'rgba(255,255,255,0.6)',
                            color: selectedDay === day ? 'white' : 'var(--text-secondary)',
                            border: selectedDay === day ? 'none' : '1px solid rgba(0,0,0,0.1)',
                            boxShadow: selectedDay === day ? 'var(--shadow-sm)' : 'none',
                            transition: 'all var(--transition-fast)'
                        }}
                    >
                        {day}
                    </button>
                ))}
            </div>

            {/* Daily Schedule */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--spacing-xl)' }}>
                {Object.entries(dailyMeals).map(([period, meal]) => (
                    <div key={period} className="glass-panel" style={{ padding: 'var(--spacing-xl)', borderRadius: 'var(--border-radius-xl)', position: 'relative', overflow: 'hidden' }}>

                        {/* Dynamic Accent Bar based on meal type */}
                        <div style={{ position: 'absolute', top: 0, left: 0, widdth: '5px', height: '100%', background: period === 'Dinner' ? 'var(--accent-secondary)' : 'var(--accent-primary)', width: '6px' }}></div>

                        <div style={{ paddingLeft: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                                <span style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{period}</span>
                                <span style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-primary)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>{meal.score}% Match</span>
                            </div>

                            <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>{meal.name}</h3>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>🔥 {meal.calories} kcal</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>⏱️ {meal.time}</span>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                <button className="btn-secondary" style={{ flex: 1, padding: 'var(--spacing-xs)', fontSize: '0.875rem' }}>View Recipe</button>
                                <button style={{ background: 'rgba(0,0,0,0.05)', border: 'none', borderRadius: 'var(--border-radius-full)', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background var(--transition-fast)' }} title="Swap Meal">
                                    ↻
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default MealPlan;
