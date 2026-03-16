import React from 'react';
import {
    Network,
    BarChart3,
    Target,
    Shuffle,
    Cpu,
    Trophy,
    History,
    MessageCircleHeart
} from 'lucide-react';

const AlgorithmSidebar = ({ activePage, onNavigate }) => {
    const phases = [
        {
            name: 'Phase 1: Foundation',
            items: [
                { name: 'Linear Regression', icon: <BarChart3 size={18} /> },
                { name: 'Logistic Regression', icon: <Target size={18} /> },
                { name: 'k-Nearest Neighbors', icon: <Network size={18} /> },
                { name: 'Decision Trees', icon: <Shuffle size={18} /> },
            ]
        },
        {
            name: 'Phase 2: Ensemble',
            items: [
                { name: 'Ridge & Lasso', icon: <Cpu size={18} /> },
                { name: 'Random Forest', icon: <Shuffle size={18} /> },
                { name: 'Boosting', icon: <Cpu size={18} /> },
            ]
        },
        {
            name: 'Theory & Prep',
            items: [
                { name: 'Interview Prep', icon: <Trophy size={18} /> },
                { name: 'History of ML', icon: <History size={18} /> },
            ]
        }
    ];

    return (
        <aside style={{
            position: 'fixed',
            left: '16px',
            top: '100px',
            bottom: '16px',
            width: '260px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            padding: '24px',
            overflowY: 'auto',
            zIndex: 900,
            background: 'transparent'
        }}>
            {phases.map((phase, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h4 style={{
                        fontSize: '11px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--text-dim)',
                        marginBottom: '4px',
                        paddingLeft: '12px'
                    }}>
                        {phase.name}
                    </h4>
                    {phase.items.map((item, i) => {
                        const isActive = activePage === item.name;
                        return (
                            <div
                                key={i}
                                onClick={() => onNavigate && onNavigate(item.name)}
                                className="glass-card"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 16px',
                                    cursor: 'pointer',
                                    borderRadius: '12px',
                                    border: isActive ? '1px solid var(--accent-primary)' : '1px solid transparent',
                                    background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                    transition: 'all 0.2s ease'
                                }}
                            >
                                <div style={{ color: isActive ? 'var(--accent-primary)' : 'var(--text-dim)' }}>
                                    {item.icon}
                                </div>
                                <span style={{ fontSize: '14px', fontWeight: isActive ? '600' : '500' }}>
                                    {item.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            ))}

            <div style={{
                marginTop: '16px',
                padding: '20px',
                background: 'rgba(99, 102, 241, 0.05)',
                border: '1px solid rgba(99, 102, 241, 0.15)',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
                    <MessageCircleHeart size={18} />
                    <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Welcome!</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                    This project started as a personal space to revise and visually understand machine learning algorithms and math. I'm sharing it publicly in case others find it useful too.
                </p>
                <div style={{ height: '1px', background: 'var(--border-glass)', margin: '4px 0' }} />
                <p style={{ fontSize: '12px', color: 'var(--text-dim)', margin: 0, lineHeight: '1.5' }}>
                    If you have suggestions, ideas, or want to collaborate, feel free to share them below.
                </p>
                <a 
                    href="https://forms.gle/h6JaVvCq9ijdqikx7" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="glass-card hover-glow"
                    style={{
                        padding: '10px 12px',
                        marginTop: '4px',
                        background: 'rgba(99, 102, 241, 0.15)',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                        borderRadius: '10px',
                        color: 'var(--text-primary)',
                        fontSize: '13px',
                        fontWeight: '600',
                        textDecoration: 'none',
                        textAlign: 'center',
                        display: 'block'
                    }}
                >
                    Submit Feedback
                </a>
            </div>
        </aside>
    );
};

export default AlgorithmSidebar;
