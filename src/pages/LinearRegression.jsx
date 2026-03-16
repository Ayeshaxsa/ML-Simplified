import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CoordinateSystem from '../components/playground/CoordinateSystem';
import Formula from '../components/math/Formula';
import { Calculator, Zap, CheckCircle2, RefreshCcw, Play, Table, Activity, PauseCircle, BookOpen } from 'lucide-react';

const LinearRegression = () => {
    const data = [{ x: 1, y: 2 }, { x: 2, y: 4 }, { x: 3, y: 5 }, { x: 4, y: 4 }, { x: 5, y: 5 }];

    const [w, setW] = useState(0.1);
    const [b, setB] = useState(0.5);
    const [iteration, setIteration] = useState(0);
    const [isSolving, setIsSolving] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [testInput, setTestInput] = useState("");
    const [prediction, setPrediction] = useState(null);
    const [gradientInfo, setGradientInfo] = useState({ wDir: "", bDir: "" });
    const [lossHistory, setLossHistory] = useState([]);

    // Calculate MSE for a given w, b
    const calculateMSE = (cw, cb) => {
        return data.reduce((acc, d) => acc + Math.pow((cw * d.x + cb) - d.y, 2), 0) / (2 * data.length);
    };

    const solveStep = () => {
        let dw = 0, db = 0, m = data.length;
        data.forEach(p => {
            const pred = w * p.x + b;
            const diff = pred - p.y;
            dw += (1 / m) * diff * p.x;
            db += (1 / m) * diff;
        });

        const info = {
            wDir: dw > 0 ? "Tilting Down" : "Tilting Up",
            bDir: db > 0 ? "Moving Down" : "Moving Up"
        };
        setGradientInfo(info);

        const nextW = w - 0.1 * dw;
        const nextB = b - 0.1 * db;
        const currentLoss = calculateMSE(w, b);

        if (Math.abs(w - nextW) < 0.001 && iteration > 10) {
            setHasFinished(true);
            setIsSolving(false);
            return;
        }

        setW(nextW);
        setB(nextB);
        setIteration(i => i + 1);
        setLossHistory(prev => [...prev, { w: w, loss: currentLoss }]);
    };

    useEffect(() => {
        let interval;
        if (isSolving) interval = setInterval(solveStep, 100);
        return () => clearInterval(interval);
    }, [isSolving, w, b]);

    const reset = () => {
        setW(0.1); setB(0.5); setIteration(0);
        setHasFinished(false); setIsSolving(false);
        setLossHistory([]);
        setTestInput("");
        setPrediction(null);
    };

    const handlePredict = () => {
        if (!testInput) return;
        const val = w * parseFloat(testInput) + b;
        setPrediction(val);
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>

            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        The Math of Regression
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/linear-regression', '_blank')}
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
                <p style={{ color: 'var(--text-dim)' }}>Watch the machine find the global minimum for your data.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px', marginBottom: '30px' }}>

                {/* LEFT COLUMN: DATA & GLOBAL MINIMA */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* DATA TABLE */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-primary)' }}>
                            <Table size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Input Values</h3>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ fontSize: '11px', color: 'var(--text-dim)', borderBottom: '1px solid var(--border-glass)' }}>
                                    <th style={{ padding: '8px' }}>X Value</th>
                                    <th style={{ padding: '8px' }}>Y Target</th>
                                </tr>
                            </thead>
                            <tbody className="mono">
                                {data.map((d, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.x}</td>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.y}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* GLOBAL MINIMA GRAPH */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-danger)' }}>
                            <Activity size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Global Minima Trace</h3>
                        </div>
                        <div style={{ height: '180px', width: '100%', position: 'relative' }}>
                            <svg width="100%" height="100%" viewBox="0 0 300 150">
                                {/* The Parabola (approximation of Loss Surface) */}
                                <path
                                    d="M 50 20 Q 150 200 250 20"
                                    fill="none"
                                    stroke="var(--border-glass)"
                                    strokeWidth="2"
                                    strokeDasharray="4 4"
                                />

                                {/* Current Position Dot - Matched to the quadratic Bezier curve path */}
                                {(() => {
                                    // Map w (0.1 -> 1.1) to t (0 -> 1)
                                    const t = Math.min(Math.max((w - 0.1) / 1.0, 0), 1);
                                    // P0=(50,20), P1=(150,200), P2=(250,20)
                                    const cx = (1 - t) * (1 - t) * 50 + 2 * (1 - t) * t * 150 + t * t * 250;
                                    const cy = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 200 + t * t * 20;
                                    return (
                                        <motion.circle
                                            cx={cx}
                                            cy={cy}
                                            r="6"
                                            fill="var(--accent-danger)"
                                            style={{ filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.5))' }}
                                        />
                                    );
                                })()}

                                <text x="120" y="145" fill="var(--text-dim)" fontSize="10">Minimum Error Point</text>
                            </svg>
                            <div style={{ fontSize: '11px', color: 'var(--text-dim)', textAlign: 'center', marginTop: '10px' }}>
                                Finding the lowest point in the "Mistake Valley"
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: THE SOLVER */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ height: '400px', background: 'var(--bg-primary)', padding: '10px', position: 'relative' }}>
                        <CoordinateSystem data={data} w={w} b={b} history={[]} />
                        <div style={{ position: 'absolute', top: '20px', left: '20px' }}>
                            <div className="glass-card" style={{ padding: '8px 16px', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--accent-primary)', fontSize: '18px', fontWeight: 'bold' }}>
                                y = {w.toFixed(2)}x + {b.toFixed(2)}
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '32px' }}>
                            <div>
                                <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Weight (w)</div>
                                <div style={{ fontSize: '24px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{w.toFixed(3)}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Bias (b)</div>
                                <div style={{ fontSize: '24px', color: 'var(--accent-secondary)', fontWeight: 'bold' }}>{b.toFixed(3)}</div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => (hasFinished ? reset() : setIsSolving(!isSolving))}
                                style={{
                                    padding: '12px 24px',
                                    background: isSolving ? 'var(--accent-danger)' : 'var(--accent-primary)',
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
            </div>

            <AnimatePresence>
                {hasFinished && (
                    <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        {/* THE EXPERT RULE CARD */}
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card" style={{ padding: '40px', textAlign: 'center', border: '2px solid var(--accent-secondary)' }}>
                            <h2 style={{ marginBottom: '16px' }}>Optimization Successful</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
                                The machine successfully navigated the loss surface and found the lowest possible error point.
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                                <div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>FINAL RULE:</div>
                                    <Formula math={`y = ${w.toFixed(3)}x + ${b.toFixed(3)}`} block />
                                </div>
                                <div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>ITERATIONS:</div>
                                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{iteration}</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* PREDICTION INPUT CARD */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card" style={{ padding: '40px' }}>
                            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Test the Expert Model</h3>
                                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Enter any input value to see what the machine predicts.</p>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', alignItems: 'center' }}>
                                <input
                                    type="number"
                                    placeholder="e.g. 10"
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
                                        background: 'var(--accent-primary)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Predict Output
                                </button>
                            </div>

                            {prediction !== null && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', textAlign: 'center', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '16px' }}>THE CALCULATION:</div>
                                    <div style={{ fontSize: '18px', marginBottom: '24px', color: 'var(--text-secondary)' }}>
                                        y = ({w.toFixed(3)} × {testInput}) + {b.toFixed(3)}
                                    </div>
                                    <div style={{ fontSize: '14px', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '8px' }}>The Resulting Prediction:</div>
                                    <div style={{ fontSize: '48px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{prediction.toFixed(4)}</div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LinearRegression;
