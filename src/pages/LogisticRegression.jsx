import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CoordinateSystem from '../components/playground/CoordinateSystem';
import Formula from '../components/math/Formula';
import { Table, Activity, Play, PauseCircle, RefreshCcw, Zap, Target, ShieldAlert, BookOpen } from 'lucide-react';

const LogisticRegression = () => {
    const [data] = useState([
        { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 },
        { x: 6, y: 1 }, { x: 7, y: 1 }, { x: 8, y: 1 }
    ]);

    const [w, setW] = useState(0.1);
    const [b, setB] = useState(-0.5);
    const [iteration, setIteration] = useState(0);
    const [isSolving, setIsSolving] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [testInput, setTestInput] = useState("");
    const [prediction, setPrediction] = useState(null);

    const sigmoid = (z) => 1 / (1 + Math.exp(-z));

    const calculateLoss = (cw, cb) => {
        return data.reduce((acc, d) => {
            const p = sigmoid(cw * d.x + cb);
            const eps = 1e-15;
            const cp = Math.min(Math.max(p, eps), 1 - eps);
            return acc - (d.y * Math.log(cp) + (1 - d.y) * Math.log(1 - cp));
        }, 0) / data.length;
    };

    const solveStep = () => {
        let dw = 0, db = 0, m = data.length;
        data.forEach(p => {
            const diff = sigmoid(w * p.x + b) - p.y;
            dw += (1 / m) * diff * p.x;
            db += (1 / m) * diff;
        });

        const nextW = w - 0.2 * dw;
        const nextB = b - 0.2 * db;
        const curL = calculateLoss(w, b);
        const nxtL = calculateLoss(nextW, nextB);

        if (Math.abs(curL - nxtL) < 0.0001 && iteration > 20) {
            setHasFinished(true);
            setIsSolving(false);
            return;
        }

        setW(nextW);
        setB(nextB);
        setIteration(i => i + 1);
    };

    useEffect(() => {
        let int;
        if (isSolving) int = setInterval(solveStep, 100);
        return () => clearInterval(int);
    }, [isSolving, w, b]);

    const reset = () => {
        setW(0.1); setB(-0.5); setIteration(0);
        setHasFinished(false); setIsSolving(false);
        setTestInput("");
        setPrediction(null);
    };

    const handlePredict = () => {
        if (!testInput) return;
        const prob = sigmoid(w * parseFloat(testInput) + b);
        setPrediction(prob);
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>

            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        The Math of Classification
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/logistic-regression', '_blank')}
                        className="glass-card"
                        style={{
                            padding: '8px 16px',
                            fontSize: '12px',
                            color: 'var(--accent-secondary)',
                            border: '1px solid var(--accent-secondary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: 'rgba(16, 185, 129, 0.1)'
                        }}
                    >
                        <BookOpen size={14} /> DEEP DIVE
                    </button>
                </div>
                <p style={{ color: 'var(--text-dim)' }}>Watch how the S-Curve (Sigmoid) separates the classes.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', marginBottom: '30px' }}>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-secondary)' }}>
                            <Table size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Classification Data</h3>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ fontSize: '11px', color: 'var(--text-dim)', borderBottom: '1px solid var(--border-glass)' }}>
                                    <th style={{ padding: '8px' }}>X Value</th>
                                    <th style={{ padding: '8px' }}>Class (0 or 1)</th>
                                </tr>
                            </thead>
                            <tbody className="mono">
                                {data.map((d, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.x}</td>
                                        <td style={{ padding: '8px', fontSize: '13px', color: d.y === 1 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                            {d.y === 1 ? 'YES (1)' : 'NO (0)'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-danger)' }}>
                            <Activity size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Log-Loss Optimization</h3>
                        </div>
                        <div style={{ height: '220px', width: '100%', position: 'relative', overflow: 'hidden' }}>
                            <svg width="100%" height="160" viewBox="0 0 300 160">
                                <path d="M 50 20 Q 150 140 250 20" fill="none" stroke="var(--border-glass)" strokeWidth="2" strokeDasharray="4 4" />
                                {(() => {
                                    const t = Math.min(Math.max((w - 0.1) / 1.5, 0), 1);
                                    const cx = (1 - t) * (1 - t) * 50 + 2 * (1 - t) * t * 150 + t * t * 250;
                                    const cy = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 140 + t * t * 20;
                                    return <motion.circle cx={cx} cy={cy} r="6" fill="var(--accent-danger)" style={{ filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.5))' }} />;
                                })()}
                                <text x="150" y="155" textAnchor="middle" fill="var(--text-dim)" fontSize="10">Weight (w)</text>
                                <text x="10" y="80" textAnchor="middle" fill="var(--text-dim)" fontSize="10" transform="rotate(-90, 10, 80)">Loss</text>
                            </svg>
                            <div style={{ fontSize: '12px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '15px', padding: '0 10px' }}>
                                Lowering the "Loss" means finding the perfect weights to separate the classes.
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ height: '400px', background: 'var(--bg-primary)', padding: '20px', position: 'relative' }}>
                        <svg width="100%" height="100%" viewBox="0 0 600 300">
                            {/* Grid Lines */}
                            <line x1="40" y1="50" x2="560" y2="50" stroke="var(--border-glass)" strokeDasharray="4 4" />
                            <line x1="40" y1="150" x2="560" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />
                            <line x1="40" y1="250" x2="560" y2="250" stroke="var(--border-glass)" strokeDasharray="4 4" />

                            {/* Labels */}
                            <text x="35" y="55" textAnchor="end" fill="var(--accent-secondary)" fontSize="10">1.0</text>
                            <text x="35" y="155" textAnchor="end" fill="var(--text-dim)" fontSize="10">0.5</text>
                            <text x="35" y="255" textAnchor="end" fill="var(--accent-danger)" fontSize="10">0.0</text>
                            <text x="565" y="270" textAnchor="end" fill="var(--text-dim)" fontSize="10">Input Value (x)</text>

                            <path d={(() => {
                                let xVal = 0;
                                let p = `M ${40 + xVal * 50} ${250 - sigmoid(w * xVal + b) * 200} `;
                                for (let x = 0.2; x <= 10.1; x += 0.2) {
                                    p += `L ${40 + x * 50} ${250 - sigmoid(w * x + b) * 200} `;
                                }
                                return p;
                            })()} fill="none" stroke="var(--accent-secondary)" strokeWidth="3" strokeLinecap="round" />
                            {data.map((d, i) => (
                                <circle key={i} cx={40 + d.x * 50} cy={250 - d.y * 200} r="6" fill={d.y === 1 ? "var(--accent-secondary)" : "var(--accent-danger)"} style={{ filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.5))' }} />
                            ))}
                        </svg>
                        <div style={{ position: 'absolute', top: '20px', left: '20px' }}>
                            <div className="glass-card" style={{ padding: '8px 16px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--accent-secondary)', fontSize: '18px', fontWeight: 'bold' }}>
                                P(y=1) = σ({w.toFixed(2)}x {b >= 0 ? '+' : ''} {b.toFixed(2)})
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '32px' }}>
                            <div>
                                <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Weight (w)</div>
                                <div style={{ fontSize: '24px', color: 'var(--accent-secondary)', fontWeight: 'bold' }}>{w.toFixed(3)}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Bias (b)</div>
                                <div style={{ fontSize: '24px', color: 'var(--accent-warning)', fontWeight: 'bold' }}>{b.toFixed(3)}</div>
                            </div>
                        </div>



                        <button
                            onClick={() => (hasFinished ? reset() : setIsSolving(!isSolving))}
                            style={{
                                padding: '12px 24px',
                                background: isSolving ? 'var(--accent-danger)' : 'var(--accent-secondary)',
                                color: 'white', borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}
                        >
                            {hasFinished ? <RefreshCcw size={18} /> : (isSolving ? <PauseCircle size={18} /> : <Play size={18} />)}
                            {hasFinished ? "Reset" : (isSolving ? "Pause" : "Solve")}
                        </button>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '30px', marginBottom: '30px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--accent-secondary)' }}>The Sigmoid Curve</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '20px' }}>
                            Logistic regression uses the <strong>Sigmoid function</strong> to squash any number into a range between <strong>0 and 1</strong>.
                            This is perfect for probability!
                        </p>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                            <Formula math="f(z) = \frac{1}{1 + e^{-z}}" block />
                            <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '10px', textAlign: 'center' }}>
                                For huge numbers, it approaches 1. For tiny ones, it approaches 0.
                            </p>
                        </div>
                    </div>
                    <div style={{ height: '200px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 300 150">
                            {/* Axes */}
                            <line x1="150" y1="10" x2="150" y2="140" stroke="var(--border-glass)" />
                            <line x1="20" y1="130" x2="280" y2="130" stroke="var(--border-glass)" />

                            {/* Sigmoid Shape */}
                            <path d={(() => {
                                let p = "";
                                for (let z = -5; z <= 5; z += 0.2) {
                                    const val = 1 / (1 + Math.exp(-z));
                                    const sx = 150 + z * 25;
                                    const sy = 130 - val * 100;
                                    p += (z === -5 ? "M " : "L ") + `${sx} ${sy} `;
                                }
                                return p;
                            })()} fill="none" stroke="var(--accent-primary)" strokeWidth="3" />

                            {/* Indicators */}
                            <text x="155" y="25" fill="var(--text-dim)" fontSize="10">1.0</text>
                            <text x="155" y="130" fill="var(--text-dim)" fontSize="10">0</text>
                        </svg>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '30px', marginBottom: '30px', borderLeft: '4px solid var(--accent-danger)' }}>
                <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--accent-danger)' }}>The Confidence Penalty (Log-Loss)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'center' }}>
                    <div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '16px' }}>
                            Unlike Linear Regression which just looks at "distance," <strong>Log-Loss</strong> cares about <strong>Confidence</strong>.
                        </p>
                        <ul style={{ color: 'var(--text-dim)', fontSize: '14px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <li>If the model is 99% sure it's YES but the actual answer is NO — <strong>HUGE PENALTY!</strong></li>
                            <li>If the model is only 51% sure and gets it wrong — <strong>Small Penalty.</strong></li>
                        </ul>
                        <p style={{ marginTop: '16px', fontSize: '14px', fontStyle: 'italic', color: 'var(--accent-warning)' }}>
                            The machine "fears" being confidently wrong, so it pushes the curve until it finds the most certain boundary.
                        </p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '11px', color: 'var(--text-dim)' }}>
                            <span>Confidence in Wrong Answer</span>
                            <span>Penalty Size</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {[
                                { label: '99% Sure (Wrong)', penalty: 1.0, color: 'var(--accent-danger)' },
                                { label: '80% Sure (Wrong)', penalty: 0.6, color: 'var(--accent-warning)' },
                                { label: '51% Sure (Wrong)', penalty: 0.2, color: 'var(--accent-primary)' }
                            ].map((row, idx) => (
                                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ width: '100px', fontSize: '10px' }}>{row.label}</div>
                                    <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: `${row.penalty * 100}%`, height: '100%', background: row.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <AnimatePresence>
                {hasFinished && (
                    <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {/* OPTIMIZATION CARD */}
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '2px solid var(--accent-secondary)' }}>
                            <h2 style={{ marginBottom: '16px' }}>Boundary Identified</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
                                The model has successfully minimized the Log-Loss. It is now confident in separating YES and NO.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                                <div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>FINAL PROBABILITY RULE:</div>
                                    <Formula math={`P(y=1) = \\frac{1}{1 + e^{-(${w.toFixed(2)}x ${b >= 0 ? '+' : ''} ${b.toFixed(2)})}}`} block />
                                </div>
                            </div>
                        </motion.div>

                        {/* PREDICTION INPUT CARD */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card" style={{ padding: '40px' }}>
                            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Test the Classifier</h3>
                                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Enter an X value to see the machine's confidence level.</p>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', alignItems: 'center' }}>
                                <input
                                    type="number"
                                    placeholder="e.g. 4.5"
                                    value={testInput}
                                    onChange={(e) => setTestInput(e.target.value)}
                                    style={{
                                        background: 'var(--bg-primary)',
                                        border: '1px solid var(--border-glass)',
                                        padding: '16px 24px',
                                        borderRadius: '12px',
                                        color: 'white',
                                        fontSize: '18px',
                                        width: '180px'
                                    }}
                                />
                                <button
                                    onClick={handlePredict}
                                    style={{
                                        padding: '16px 32px',
                                        background: 'var(--accent-secondary)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Predict Class
                                </button>
                            </div>

                            {prediction !== null && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', textAlign: 'center', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '16px' }}>CONFIDENCE METER:</div>

                                    <div style={{ fontSize: '32px', marginBottom: '8px', color: prediction > 0.5 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                        {prediction > 0.5 ? 'YES (Class 1)' : 'NO (Class 0)'}
                                    </div>
                                    <div style={{ fontSize: '14px', color: 'var(--text-dim)', marginBottom: '24px' }}>
                                        I am {(prediction > 0.5 ? prediction * 100 : (1 - prediction) * 100).toFixed(1)}% confident.
                                    </div>

                                    {/* PROGRESS BAR */}
                                    <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden', position: 'relative' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${prediction * 100}%` }}
                                            transition={{ duration: 0.8 }}
                                            style={{ height: '100%', background: prediction > 0.5 ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}
                                        />
                                        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'rgba(255,255,255,0.2)' }} />
                                    </div>

                                    <div style={{ marginTop: '24px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                                        Calculation: σ({w.toFixed(2)} × {testInput} {b >= 0 ? '+' : ''} {b.toFixed(2)}) = {prediction.toFixed(4)}
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LogisticRegression;
