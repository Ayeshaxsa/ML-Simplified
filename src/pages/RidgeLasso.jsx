import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Formula from '../components/math/Formula';
import { Table, Cpu, Zap, Activity, Info, TrendingDown, Target, ShieldAlert, BarChart3, Minimize2, BookOpen } from 'lucide-react';

const RidgeLasso = () => {
    // Generate synthetic data with noise
    const [noiseScale, setNoiseScale] = useState(25);
    const [alpha, setAlpha] = useState(1.0);
    const [activeModel, setActiveModel] = useState('Ridge'); // 'OLS', 'Ridge', 'Lasso'

    // Base data: y = 2x^2 - 1.5x + 5 + noise
    const [data, setData] = useState([]);

    const generateData = () => {
        const newData = [];
        for (let x = -5; x <= 5; x += 1) {
            const yBase = 2 * x * x - 1.5 * x + 5;
            const noise = (Math.random() - 0.5) * noiseScale;
            newData.push({ x, y: yBase + noise });
        }
        setData(newData);
    };

    useEffect(() => {
        generateData();
    }, [noiseScale]);

    // Polynomial basis expansion (degree 3)
    // Features: [x^2, x, 1]
    const solve = () => {
        if (data.length === 0) return { w: [0, 0, 0], points: [] };

        // Simple Gradient Descent for Ridge/Lasso Visualization
        // We handle degree 2 polynomial for simplicity: y = w2*x^2 + w1*x + b
        let w2 = 1, w1 = 0, b = 0;
        const lr = 0.001;
        const iterations = 2000;

        for (let i = 0; i < iterations; i++) {
            let dw2 = 0, dw1 = 0, db = 0;
            data.forEach(p => {
                const pred = w2 * p.x * p.x + w1 * p.x + b;
                const error = pred - p.y;
                dw2 += error * p.x * p.x;
                dw1 += error * p.x;
                db += error;
            });

            // Ridge Penalty: alpha * w^2 => Gradient: alpha * w
            // Lasso Penalty: alpha * |w| => Gradient: alpha * sign(w)
            if (activeModel === 'Ridge') {
                dw2 += alpha * w2;
                dw1 += alpha * w1;
            } else if (activeModel === 'Lasso') {
                dw2 += alpha * Math.sign(w2) * 5; // Lasso needs a bit more nudge to hit zero in visual
                dw1 += alpha * Math.sign(w1) * 5;
            }

            w2 -= lr * dw2 / data.length;
            w1 -= lr * dw1 / data.length;
            b -= lr * db / data.length;

            // Lasso Soft-Thresholding Approximation
            if (activeModel === 'Lasso') {
                if (Math.abs(w2) < alpha * 0.05) w2 = 0;
                if (Math.abs(w1) < alpha * 0.05) w1 = 0;
            }
        }

        const plotPoints = [];
        for (let x = -6; x <= 6; x += 0.2) {
            plotPoints.push({ x, y: w2 * x * x + w1 * x + b });
        }

        return { w: [w2, w1, b], points: plotPoints };
    };

    const result = useMemo(solve, [data, activeModel, alpha]);

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        Ridge & Lasso Regression
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/ridge-lasso', '_blank')}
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
                <p style={{ color: 'var(--text-dim)' }}>Shrink the weights to stop the model from "over-guessing" the noise.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 1.5fr', gap: '30px', marginBottom: '30px' }}>

                {/* TOOLBOX */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--accent-primary)' }}>
                            <Cpu size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Model Selector</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {['OLS (Standard)', 'Ridge', 'Lasso'].map(m => (
                                <button
                                    key={m}
                                    onClick={() => setActiveModel(m === 'OLS (Standard)' ? 'OLS' : m)}
                                    style={{
                                        padding: '16px',
                                        background: activeModel === (m === 'OLS (Standard)' ? 'OLS' : m) ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.03)',
                                        border: `1px solid ${activeModel === (m === 'OLS (Standard)' ? 'OLS' : m) ? 'var(--accent-primary)' : 'var(--border-glass)'}`,
                                        borderRadius: '12px',
                                        color: activeModel === (m === 'OLS (Standard)' ? 'OLS' : m) ? 'white' : 'var(--text-secondary)',
                                        textAlign: 'left',
                                        fontWeight: activeModel === (m === 'OLS (Standard)' ? 'OLS' : m) ? '700' : '400',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}
                                >
                                    {m}
                                    {activeModel === (m === 'OLS (Standard)' ? 'OLS' : m) && <Zap size={14} fill="currentColor" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--accent-warning)' }}>
                            <TrendingDown size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Tuning Parameters</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Penalty Strength (α)</span>
                                    <span className="mono" style={{ color: 'var(--accent-warning)', fontSize: '12px' }}>{alpha.toFixed(1)}</span>
                                </div>
                                <input
                                    type="range" min="0" max="20" step="1" value={alpha}
                                    onChange={e => setAlpha(parseFloat(e.target.value))}
                                    disabled={activeModel === 'OLS'}
                                    style={{ width: '100%', accentColor: 'var(--accent-warning)', opacity: activeModel === 'OLS' ? 0.3 : 1 }}
                                />
                            </div>

                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Data Noise</span>
                                    <span className="mono" style={{ color: 'var(--accent-danger)', fontSize: '12px' }}>{noiseScale}</span>
                                </div>
                                <input
                                    type="range" min="0" max="100" step="5" value={noiseScale}
                                    onChange={e => setNoiseScale(parseInt(e.target.value))}
                                    style={{ width: '100%', accentColor: 'var(--accent-danger)' }}
                                />
                            </div>
                        </div>

                        <button
                            onClick={generateData}
                            style={{
                                marginTop: '24px', width: '100%', padding: '12px', background: 'transparent',
                                border: '1px solid var(--border-glass)', borderRadius: '10px', color: 'var(--text-secondary)',
                                fontSize: '12px', cursor: 'pointer', transition: 'all 0.2s'
                            }}
                        >
                            Shuffle Data Points
                        </button>
                    </div>
                </div>

                {/* THE MAIN VIZ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ height: '450px', background: 'var(--bg-primary)', position: 'relative', padding: '20px', overflow: 'hidden' }}>
                        <svg width="100%" height="100%" viewBox="0 0 500 400">
                            {/* Grid */}
                            {[...Array(11)].map((_, i) => (
                                <React.Fragment key={i}>
                                    <line x1={i * 50} y1="0" x2={i * 50} y2="400" stroke="var(--border-glass)" strokeDasharray="4 4" />
                                    <line x1="0" y1={i * 40} x2="500" y2={i * 40} stroke="var(--border-glass)" strokeDasharray="4 4" />
                                </React.Fragment>
                            ))}

                            {/* X and Y Axis */}
                            <line x1="250" y1="0" x2="250" y2="400" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                            <line x1="0" y1="350" x2="500" y2="350" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

                            {/* Regression Line */}
                            <path
                                d={(() => {
                                    let p = "";
                                    result.points.forEach((pt, i) => {
                                        const sx = 250 + pt.x * 40;
                                        const sy = 350 - pt.y * 5;
                                        p += (i === 0 ? "M " : "L ") + `${sx} ${sy} `;
                                    });
                                    return p;
                                })()}
                                fill="none"
                                stroke="var(--accent-primary)"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />

                            {/* Data Points */}
                            {data.map((d, i) => (
                                <circle
                                    key={i}
                                    cx={250 + d.x * 40}
                                    cy={350 - d.y * 5}
                                    r="5"
                                    fill="var(--accent-secondary)"
                                    style={{ filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.5))' }}
                                />
                            ))}
                        </svg>

                        <div style={{ position: 'absolute', top: '24px', left: '24px' }}>
                            <div className="glass-card" style={{ padding: '8px 16px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--accent-primary)', fontSize: '14px' }}>
                                {activeModel} Fit Quality
                            </div>
                        </div>
                    </div>

                    {/* WEIGHT MONITOR */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--accent-secondary)' }}>
                            <BarChart3 size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Weight Shrinkage (The coefficients)</h3>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                            {[
                                { label: 'w² (Curve)', val: result.w[0] },
                                { label: 'w¹ (Slope)', val: result.w[1] },
                                { label: 'Bias', val: result.w[2] }
                            ].map((w, idx) => (
                                <div key={idx} style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>{w.label}</div>
                                    <div style={{ height: '80px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-glass)' }}>
                                        <motion.div
                                            animate={{ height: `${Math.min(Math.abs(w.val) * 5, 100)}%` }}
                                            style={{
                                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                                background: w.val === 0 ? 'var(--text-dim)' : 'var(--accent-secondary)',
                                                opacity: w.val === 0 ? 0.3 : 1
                                            }}
                                        />
                                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                                            {w.val.toFixed(2)}
                                        </div>
                                    </div>
                                    {activeModel === 'Lasso' && w.val === 0 && <span style={{ fontSize: '9px', color: 'var(--accent-danger)' }}>ZEROED OUT</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* EDUCATIONAL CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
                <div className="glass-card" style={{ padding: '30px' }}>
                    <h3 style={{ color: 'var(--accent-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Minimize2 size={20} /> Ridge: The Rubber Band
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                        Ridge regression adds a penalty proportional to the <strong>square</strong> of the weights.
                        Imagine every weight is tied to zero by a rubber band. It pulls them back to keep them from getting too big,
                        resulting in a smoother, less sensitive curve.
                    </p>
                    <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                        <Formula math="Loss = Error + \alpha \sum w^2" block />
                    </div>
                </div>

                <div className="glass-card" style={{ padding: '30px' }}>
                    <h3 style={{ color: 'var(--accent-warning)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Target size={20} /> Lasso: The Feature Selector
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                        Lasso is unique because it can pull weights <strong>exactly to zero</strong>.
                        It doesn't just shrink them; it "turns off" features that are noisy or irrelevant.
                        This makes it incredible for simplifying models!
                    </p>
                    <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                        <Formula math="Loss = Error + \alpha \sum |w|" block />
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '1px solid var(--accent-secondary)' }}>
                <ShieldAlert size={40} color="var(--accent-secondary)" style={{ marginBottom: '20px' }} />
                <h2 style={{ marginBottom: '12px' }}>Avoid the "Overfit" Trap</h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
                    Standard OLS (Standard) tries to fit every single zig-zag of the noise. While it looks perfect on these points,
                    it will fail miserably on new data. <strong>Regularization</strong> (Ridge/Lasso) builds a model that is "wrong" on some training points,
                    but "right" about the general shape of reality.
                </p>
            </div>
        </div>
    );
};

export default RidgeLasso;
