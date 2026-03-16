import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Formula from '../components/math/Formula';
import { Table, Network, Play, Map, Users, Target, RefreshCcw, BookOpen } from 'lucide-react';

const KNearestNeighbors = () => {
    const [data] = useState([
        { x: 1, y: 7, label: 'A' }, { x: 2, y: 6, label: 'A' }, { x: 3, y: 8, label: 'A' },
        { x: 6, y: 2, label: 'B' }, { x: 7, y: 3, label: 'B' }, { x: 8, y: 2, label: 'B' }
    ]);

    const [k, setK] = useState(3);
    const [query, setQuery] = useState({ x: 4.5, y: 4.5 });
    const [neighbors, setNeighbors] = useState([]);
    const [prediction, setPrediction] = useState(null);

    // Calculate Euclidean Distance
    const getDist = (p1, p2) => Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

    const solve = () => {
        const dists = data.map(d => ({
            ...d,
            dist: getDist(d, query)
        })).sort((a, b) => a.dist - b.dist);

        const closest = dists.slice(0, k);
        setNeighbors(closest);

        const votes = closest.reduce((acc, curr) => {
            acc[curr.label] = (acc[curr.label] || 0) + 1;
            return acc;
        }, {});

        const winner = Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b);
        setPrediction({ winner, votes });
    };

    useEffect(() => {
        solve();
    }, [query, k]);

    const handleCanvasClick = (e) => {
        const svg = e.currentTarget;
        const rect = svg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 10;
        const y = 10 - ((e.clientY - rect.top) / rect.height) * 10;
        setQuery({ x, y });
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        k-Nearest Neighbors
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/knn', '_blank')}
                        className="glass-card"
                        style={{
                            padding: '8px 16px',
                            fontSize: '12px',
                            color: 'var(--accent-warning)',
                            border: '1px solid var(--accent-warning)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: 'rgba(245, 158, 11, 0.1)'
                        }}
                    >
                        <BookOpen size={14} /> DEEP DIVE
                    </button>
                </div>
                <p style={{ color: 'var(--text-dim)' }}>Move the query point to see who its neighbors are.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>

                {/* LEFT: THE TALLY & DATA */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* VOTING TALLY */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--accent-primary)' }}>
                            <Users size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Neighborhood Vote (k={k})</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {['A', 'B'].map(label => (
                                <div key={label} style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>CLASS {label}</span>
                                        <span style={{ fontWeight: 'bold', color: label === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)' }}>
                                            {prediction?.votes[label] || 0} Votes
                                        </span>
                                    </div>
                                    <div style={{ height: '6px', background: 'var(--bg-primary)', borderRadius: '10px', overflow: 'hidden' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${((prediction?.votes[label] || 0) / k) * 100}%` }}
                                            style={{ height: '100%', background: label === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)' }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* DISTANCE TABLE */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-warning)' }}>
                            <Map size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Closest Distances</h3>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ fontSize: '11px', color: 'var(--text-dim)', borderBottom: '1px solid var(--border-glass)' }}>
                                    <th style={{ padding: '8px' }}>Target</th>
                                    <th style={{ padding: '8px' }}>Gap (Dist)</th>
                                </tr>
                            </thead>
                            <tbody className="mono">
                                {neighbors.map((n, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '8px', fontSize: '12px', color: n.label === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)' }}>Class {n.label}</td>
                                        <td style={{ padding: '8px', fontSize: '12px' }}>{n.dist.toFixed(3)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* RIGHT: THE INTERACTIVE MAP */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ height: '480px', background: 'var(--bg-primary)', position: 'relative', cursor: 'crosshair', padding: '20px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 400 400" onClick={handleCanvasClick}>
                            {/* Grid Lines */}
                            {[...Array(11)].map((_, i) => (
                                <React.Fragment key={i}>
                                    <line x1={i * 40} y1="0" x2={i * 40} y2="400" stroke="var(--border-glass)" strokeWidth="0.5" />
                                    <line x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="var(--border-glass)" strokeWidth="0.5" />
                                </React.Fragment>
                            ))}

                            {/* Neighborhood Radar Lines */}
                            {neighbors.map((n, i) => (
                                <line
                                    key={i}
                                    x1={query.x * 40} y1={400 - query.y * 40}
                                    x2={n.x * 40} y2={400 - n.y * 40}
                                    stroke={n.label === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
                                    strokeWidth="1"
                                    strokeDasharray="4 4"
                                    opacity="0.4"
                                />
                            ))}

                            {/* Data Points */}
                            {data.map((d, i) => (
                                <circle
                                    key={i}
                                    cx={d.x * 40} cy={400 - d.y * 40}
                                    r="8"
                                    fill={d.label === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
                                    style={{ filter: `drop-shadow(0 0 8px ${d.label === 'A' ? 'rgba(99, 102, 241, 0.4)' : 'rgba(16, 185, 129, 0.4)'})` }}
                                />
                            ))}

                            {/* Query Point (The User) */}
                            <motion.circle
                                cx={query.x * 40} cy={400 - query.y * 40}
                                r="10"
                                fill="white"
                                stroke="var(--accent-warning)"
                                strokeWidth="3"
                                animate={{ r: [10, 14, 10] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            />
                        </svg>

                        <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div className="glass-card" style={{ padding: '8px 16px', fontSize: '12px' }}>
                                Click anywhere to move the Query Point
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>NEIGHBORS (k):</span>
                                <input
                                    type="range" min="1" max="5" step="2" value={k}
                                    onChange={e => setK(parseInt(e.target.value))}
                                    style={{ accentColor: 'var(--accent-warning)' }}
                                />
                                <span className="mono" style={{ color: 'var(--accent-warning)' }}>{k}</span>
                            </div>
                        </div>
                    </div>

                    {/* THE FINAL DECISION */}
                    <AnimatePresence>
                        {prediction && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card" style={{ padding: '30px', textAlign: 'center', border: `2px solid ${prediction.winner === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)'}` }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>Prediction for Location ({query.x.toFixed(1)}, {query.y.toFixed(1)}):</div>
                                <h2 style={{ fontSize: '32px', color: prediction.winner === 'A' ? 'var(--accent-primary)' : 'var(--accent-secondary)' }}>
                                    It's a Class {prediction.winner}!
                                </h2>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                                    Since {prediction.votes[prediction.winner]} out of {k} nearest neighbors are {prediction.winner}.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default KNearestNeighbors;
