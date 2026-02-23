import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function Dashboard() {
    const macrosData = {
        labels: ['Protein', 'Carbs', 'Fat'],
        datasets: [{
            data: [35, 45, 20],
            backgroundColor: [
                'rgba(16, 185, 129, 0.8)', // Primary focus (Green)
                'rgba(99, 102, 241, 0.8)', // Secondary focus (Indigo)
                'rgba(245, 158, 11, 0.8)'  // Warning/Fat (Orange)
            ],
            hoverOffset: 4,
            borderWidth: 0
        }]
    };

    const options = {
        plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } },
            tooltip: { backgroundColor: 'white', titleColor: '#0f172a', bodyColor: '#475569', borderColor: 'rgba(0,0,0,0.1)', borderWidth: 1 }
        },
        cutout: '70%'
    };

    return (
        <div className="page-content animate-fade-in">
            <div className="welcome-banner glass-panel">
                <div>
                    <h3 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: 'var(--spacing-xs)' }}>Good Morning, Chef! ☀️</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Your AI-curated meal plan for the week is ready.</p>
                </div>
                <button className="btn-primary" style={{ alignSelf: 'center', boxShadow: 'var(--shadow-glow)' }}>View Today's Plan</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--spacing-2xl)' }}>

                {/* Analytics Card */}
                <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', borderRadius: 'var(--border-radius-xl)', display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ marginBottom: 'var(--spacing-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        Today's Macros Target <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', background: 'var(--bg-tertiary)', padding: '4px 8px', borderRadius: '12px' }}>1800 kcal</span>
                    </h4>
                    <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ width: '220px', height: '220px' }}>
                            <Doughnut data={macrosData} options={options} />
                        </div>
                        {/* Center Text */}
                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none', marginTop: '-15px' }}>
                            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)', lineHeight: 1 }}>65%</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>On Track</span>
                        </div>
                    </div>
                </div>

                {/* Dynamic Grocery/Expiration List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>

                    <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', borderRadius: 'var(--border-radius-xl)', flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                            <h4 style={{ margin: 0 }}>🚨 Expiring Soon</h4>
                            <a href="/pantry" style={{ fontSize: '0.875rem' }}>View All</a>
                        </div>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ padding: 'var(--spacing-sm) 0', borderBottom: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <span style={{ display: 'block', fontWeight: '500' }}>Fresh Spinach</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>200g</span>
                                </div>
                                <span style={{ color: 'var(--error)', fontWeight: 'bold', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 8px', borderRadius: '8px', fontSize: '0.8rem' }}>Tomorrow</span>
                            </li>
                            <li style={{ padding: 'var(--spacing-sm) 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <span style={{ display: 'block', fontWeight: '500' }}>Almond Milk</span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>0.5 Liters</span>
                                </div>
                                <span style={{ color: 'var(--warning)', fontWeight: 'bold', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 8px', borderRadius: '8px', fontSize: '0.8rem' }}>3 Days</span>
                            </li>
                        </ul>
                        <button className="btn-secondary" style={{ width: '100%', marginTop: 'var(--spacing-md)', borderStyle: 'dashed' }}>
                            ✨ Smart Recipe for Spinach
                        </button>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Dashboard;
