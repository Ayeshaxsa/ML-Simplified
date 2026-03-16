import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, Trees, Users, Zap, Play, RefreshCcw, Wind, Sun, Thermometer, BookOpen } from 'lucide-react';

const RandomForest = () => {
    // Standardizing on full words for clarity
    const fullData = [
        { out: 'Sunny', wind: 'Low', temp: 'Hot', hike: 'Yes' },
        { out: 'Sunny', wind: 'High', temp: 'Hot', hike: 'Yes' },
        { out: 'Rainy', wind: 'Low', temp: 'Cold', hike: 'No' },
        { out: 'Rainy', wind: 'High', temp: 'Cold', hike: 'No' },
        { out: 'Sunny', wind: 'Low', temp: 'Cold', hike: 'Yes' },
        { out: 'Rainy', wind: 'Low', temp: 'Hot', hike: 'No' },
    ];

    const [query, setQuery] = useState({ out: 'Sunny', wind: 'High', temp: 'Hot' });
    const [isVoted, setIsVoted] = useState(false);
    const [votes, setVotes] = useState([null, null, null, null, null]);
    const [isThinking, setIsThinking] = useState(false);

    // Each tree now has a name and a specific logical "Personality"
    const trees = [
        { name: "The Sun-Seeker", rule: (q) => q.out === 'Sunny' ? 'Y' : 'N' },
        { name: "Heat Expert", rule: (q) => q.temp === 'Hot' ? 'Y' : 'N' },
        { name: "The Breeze-Loather", rule: (q) => q.wind === 'High' ? 'N' : 'Y' },
        { name: "Cautious Hiker", rule: (q) => (q.out === 'Sunny' && q.wind === 'Low') ? 'Y' : 'N' },
        { name: "Weather Guard", rule: (q) => q.out === 'Rainy' ? 'N' : (q.wind === 'High' ? 'N' : 'Y') }
    ];

    const runForest = () => {
        setIsThinking(true);
        setIsVoted(false);

        setTimeout(() => {
            const results = trees.map(t => t.rule(query));
            setVotes(results);
            setIsThinking(false);
            setIsVoted(true);
        }, 1200);
    };

    const reset = () => {
        setIsVoted(false);
        setVotes([null, null, null, null, null]);
        setIsThinking(false);
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        Random Forest
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/random-forest', '_blank')}
                        className="glass-card"
                        style={{
                            padding: '8px 16px',
                            fontSize: '12px',
                            color: 'var(--accent-primary)',
                            border: '1px solid var(--accent-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: 'rgba(99, 102, 241, 0.1)'
                        }}
                    >
                        <BookOpen size={14} /> DEEP DIVE
                    </button>
                </div>
                <p style={{ color: 'var(--text-dim)' }}>A group of "Expert Trees" voting on your input. Wind matters now!</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* INPUTS FOR THE COUNCIL */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--accent-primary)' }}>
                            <Zap size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Set Local Conditions</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
                                    <Sun size={16} /> <span>Outlook:</span>
                                </div>
                                <select
                                    value={query.out} onChange={e => setQuery({ ...query, out: e.target.value })}
                                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '8px', borderRadius: '8px', color: 'white' }}
                                >
                                    <option value="Sunny">Sunny</option>
                                    <option value="Rainy">Rainy</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-secondary)' }}>
                                    <Wind size={16} /> <span>Wind Strength:</span>
                                </div>
                                <select
                                    value={query.wind} onChange={e => setQuery({ ...query, wind: e.target.value })}
                                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '8px', borderRadius: '8px', color: 'white' }}
                                >
                                    <option value="High">High (Harder)</option>
                                    <option value="Low">Low (Gentle)</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-warning)' }}>
                                    <Thermometer size={16} /> <span>Temp:</span>
                                </div>
                                <select
                                    value={query.temp} onChange={e => setQuery({ ...query, temp: e.target.value })}
                                    style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '8px', borderRadius: '8px', color: 'white' }}
                                >
                                    <option value="Hot">Hot</option>
                                    <option value="Cold">Cold</option>
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={() => (isVoted ? reset() : runForest())}
                            disabled={isThinking}
                            style={{
                                marginTop: '24px', width: '100%', padding: '16px',
                                background: isThinking ? 'var(--accent-danger)' : 'var(--accent-primary)',
                                color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                            }}
                        >
                            {isThinking ? <Zap size={18} className="animate-pulse" /> : (isVoted ? <RefreshCcw size={18} /> : <Play size={18} />)}
                            {isThinking ? "Trees are thinking..." : (isVoted ? "Change Conditions" : "Ask the Forest")}
                        </button>
                    </div>

                    {/* VOTE TALLY */}
                    <AnimatePresence>
                        {isVoted && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: '24px', textAlign: 'center', border: '2px solid var(--accent-secondary)' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '8px' }}>FOREST VERDICT:</div>
                                <div style={{ fontSize: '32px', color: 'var(--accent-secondary)', fontWeight: 'bold' }}>
                                    {votes.filter(v => v === 'Y').length >= 3 ? 'GO HIKE!' : 'STAY HOME'}
                                </div>
                                <p style={{ fontSize: '13px', color: 'var(--text-dim)', marginTop: '8px' }}>
                                    Majority reached: {votes.filter(v => v === 'Y').length} vs {votes.filter(v => v === 'N').length}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* THE COUNCIL GRID */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ padding: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '20px' }}>
                        {trees.map((tree, i) => (
                            <motion.div
                                key={i}
                                animate={isThinking ? { y: [0, -10, 0], rotate: [0, -5, 5, 0] } : {}}
                                transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                style={{
                                    padding: '20px', borderRadius: '16px', border: '1px solid var(--border-glass)',
                                    background: votes[i] === 'Y' ? 'rgba(16, 185, 129, 0.1)' : (votes[i] === 'N' ? 'rgba(239, 68, 68, 0.1)' : 'transparent'),
                                    textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'
                                }}
                            >
                                <Trees size={32} style={{ color: votes[i] === 'Y' ? 'var(--accent-secondary)' : (votes[i] === 'N' ? 'var(--accent-danger)' : 'var(--text-dim)') }} />
                                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{tree.name}</div>
                                {votes[i] && (
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ fontSize: '18px', fontWeight: 'bold', color: votes[i] === 'Y' ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                        {votes[i] === 'Y' ? 'YES' : 'NO'}
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    <div className="glass-card" style={{ padding: '24px', background: 'var(--bg-primary)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-warning)' }}>
                            <Wind size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>How Wind Changed the Vote</h3>
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--text-dim)', lineHeight: '1.6' }}>
                            Notice the <strong>Breeze-Loather</strong> and <strong>Weather Guard</strong> trees. They are programmed to vote "NO" as soon as Wind is set to "High." Because Random Forest uses different rules for each tree, it's more likely to catch specific dangers that a single tree might miss!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RandomForest;
