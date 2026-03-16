import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, Zap, Play, RefreshCcw, Target, ShieldCheck, ChevronRight, Activity, TrendingUp, BookOpen, Globe } from 'lucide-react';

const Boosting = () => {
    const [data, setData] = useState([
        { x: 1, y: 5, label: 1, weight: 1 },
        { x: 3, y: 1, label: -1, weight: 1 },
        { x: 5, y: 7, label: 1, weight: 1 },
        { x: 7, y: 3, label: -1, weight: 1 },
        { x: 2, y: 8, label: 1, weight: 1 },
        { x: 6, y: 1, label: -1, weight: 1 },
        { x: 8, y: 5, label: -1, weight: 1 },
    ]);

    const [learners, setLearners] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isTraining, setIsTraining] = useState(false);

    const findBestStump = (currentData) => {
        let bestSplit = 0;
        let bestError = Infinity;
        let bestDir = 1;
        let bestAxis = 'x';

        ['x', 'y'].forEach(axis => {
            for (let val = 0.5; val < 9; val += 0.5) {
                [1, -1].forEach(dir => {
                    let error = 0;
                    currentData.forEach(d => {
                        const pred = d[axis] < val ? dir : -dir;
                        if (pred !== d.label) error += d.weight;
                    });
                    if (error < bestError) {
                        bestError = error;
                        bestSplit = val;
                        bestDir = dir;
                        bestAxis = axis;
                    }
                });
            }
        });
        return { split: bestSplit, dir: bestDir, axis: bestAxis, error: bestError };
    };

    const trainStep = () => {
        if (currentStep >= 5) return;
        setIsTraining(true);

        setTimeout(() => {
            const stump = findBestStump(data);
            const amountOfSay = 0.5 * Math.log((1 - stump.error / data.reduce((a, b) => a + b.weight, 0)) / (stump.error / data.reduce((a, b) => a + b.weight, 0) + 0.0001));

            // Update weights
            const newData = data.map(d => {
                const pred = d[stump.axis] < stump.split ? stump.dir : -stump.dir;
                const newWeight = d.weight * Math.exp(-amountOfSay * d.label * pred);
                return { ...d, weight: newWeight };
            });

            // Normalize weights
            const totalWeight = newData.reduce((acc, curr) => acc + curr.weight, 0);
            newData.forEach(d => d.weight /= totalWeight);

            setLearners([...learners, { ...stump, say: amountOfSay }]);
            setData(newData);
            setCurrentStep(currentStep + 1);
            setIsTraining(false);
        }, 800);
    };

    const reset = () => {
        setData(data.map(d => ({ ...d, weight: 1 / data.length })));
        setLearners([]);
        setCurrentStep(0);
    };

    const finalPredict = (x, y) => {
        if (learners.length === 0) return 1; // Default background color
        let score = 0;
        learners.forEach(l => {
            const pred = (l.axis === 'x' ? x : y) < l.split ? l.dir : -l.dir;
            score += l.say * pred;
        });
        return score > 0 ? 1 : -1;
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        AdaBoost: The Persistent Student
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/boosting', '_blank')}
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
                <p style={{ color: 'var(--text-dim)', maxWidth: '750px', margin: '0 auto', fontSize: '16px', lineHeight: '1.6' }}>
                    Instead of training one massive complicated AI, what if we trained many simple AIs, and told each new one to <strong style={{color: 'var(--text-primary)'}}>focus strictly on the mistakes</strong> of the previous ones? They "boost" each other's performance!
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>

                {/* INTERACTIVE MAP */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ padding: '24px', background: 'rgba(99, 102, 241, 0.05)', borderLeft: '4px solid var(--accent-primary)' }}>
                        <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Zap size={18} color="var(--accent-primary)" /> What are you seeing here?
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                            This 2D graph plots <strong style={{color: 'var(--accent-primary)'}}>Blue (+1)</strong> and <strong style={{color: 'var(--accent-danger)'}}>Red (-1)</strong> classes.
                            When you click "Train", a weak AI draws a single straight line to separate them. Watch the misclassified points <strong style={{color: 'white'}}>GROW in size</strong> (meaning they gain weight and priority), forcing the <em>next</em> AI line to fix those specific mistakes! The faded background color represents the combined "Master Vote" of all lines.
                        </p>
                    </div>

                    <div className="glass-card" style={{ height: '400px', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden', padding: '20px' }}>
                        <svg width="100%" height="100%" viewBox="0 0 400 400">
                            {/* 2D DECISION AREA GRID */}
                            {learners.length > 0 && [...Array(40)].map((_, i) => 
                                [...Array(40)].map((_, j) => {
                                    const gridX = i * 10 + 5;
                                    const gridY = j * 10 + 5;
                                    const dataX = gridX / 40;
                                    const dataY = (400 - gridY) / 40;
                                    const pred = finalPredict(dataX, dataY);
                                    return (
                                        <rect
                                            key={`${i}-${j}`}
                                            x={i * 10} y={j * 10} width="10" height="10"
                                            fill={pred === 1 ? 'var(--accent-primary)' : 'var(--accent-danger)'}
                                            opacity="0.1"
                                        />
                                    );
                                })
                            )}

                            {/* Base Grid Boundary */}
                            <line x1="0" y1="400" x2="400" y2="400" stroke="var(--border-glass)" />

                            {/* History of Split Lines */}
                            {learners.map((l, index) => (
                                <motion.line
                                    key={index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: index === learners.length - 1 ? 0.9 : 0.3 }}
                                    x1={l.axis === 'x' ? l.split * 40 : 0} 
                                    y1={l.axis === 'x' ? 0 : 400 - l.split * 40}
                                    x2={l.axis === 'x' ? l.split * 40 : 400} 
                                    y2={l.axis === 'x' ? 400 : 400 - l.split * 40}
                                    stroke="var(--accent-warning)"
                                    strokeWidth={index === learners.length - 1 ? "4" : "2"}
                                    strokeDasharray="10 5"
                                />
                            ))}

                            {/* Data Points - SIZE REPRESENTS WEIGHT */}
                            {data.map((d, i) => (
                                <motion.circle
                                    key={i}
                                    cx={d.x * 40} cy={400 - d.y * 40}
                                    animate={{ r: 5 + d.weight * 100 }}
                                    fill={d.label === 1 ? 'var(--accent-primary)' : 'var(--accent-danger)'}
                                    style={{ filter: d.weight > 0.2 ? 'drop-shadow(0 0 10px rgba(255,255,255,0.3))' : 'none' }}
                                />
                            ))}
                        </svg>

                        {/* LEGEND */}
                        <div style={{ position: 'absolute', top: '24px', right: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div className="glass-card" style={{ padding: '8px 12px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.6)' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-primary)' }} /> Positive (1)
                            </div>
                            <div className="glass-card" style={{ padding: '8px 12px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.6)' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-danger)' }} /> Negative (-1)
                            </div>
                            <div className="glass-card" style={{ padding: '8px 12px', fontSize: '11px', border: '1px solid var(--accent-warning)', background: 'rgba(0,0,0,0.6)' }}>
                                Large Point = "Focus Areas"
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <button
                            onClick={trainStep}
                            disabled={isTraining || currentStep >= 5}
                            style={{
                                flex: 2, padding: '20px', borderRadius: '16px', border: 'none',
                                background: currentStep >= 5 ? 'var(--border-glass)' : 'var(--accent-primary)',
                                color: 'white', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                                boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)'
                            }}
                        >
                            {isTraining ? <Activity className="animate-spin" /> : <Play size={20} />}
                            {currentStep >= 5 ? 'Ensemble Complete' : `Train Weak Learner ${currentStep + 1}`}
                        </button>
                        <button
                            onClick={reset}
                            style={{
                                flex: 1, padding: '20px', borderRadius: '16px', border: '1px solid var(--border-glass)',
                                background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer'
                            }}
                        >
                            <RefreshCcw size={20} />
                        </button>
                    </div>
                </div>

                {/* THE ENSEMBLE TOWER */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--accent-secondary)' }}>
                            <ShieldCheck size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>The Global Council</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <AnimatePresence>
                                {learners.length === 0 && (
                                    <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '14px' }}>
                                        No learners yet. Add weights to your ensemble!
                                    </div>
                                )}
                                {learners.map((l, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        className="glass-card"
                                        style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderLeft: '3px solid var(--accent-warning)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'var(--accent-warning)' }}>
                                                {i + 1}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Decision Stump</div>
                                                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Split: {l.axis}={l.split.toFixed(1)}</div>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Amount of Say</div>
                                            <div style={{ fontSize: '16px', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{l.say.toFixed(2)}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="glass-card" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '18px', marginBottom: '16px', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Zap size={18} /> The Core Intuition
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>
                            Imagine taking a test with friends. Friend 1 gets some questions wrong. Friend 2 says, "I'll study exactly what Friend 1 missed!" Friend 3 studies Friend 2's mistakes. Together, your group is a genius.
                        </p>
                        <div style={{ padding: '12px', background: 'rgba(99,102,241,0.1)', borderLeft: '3px solid var(--accent-primary)', borderRadius: '0 8px 8px 0', fontSize: '13px', color: 'var(--text-primary)', marginBottom: '24px' }}>
                            <strong>Rule of Boosting:</strong> Weak learners + Focus on mistakes = Strong master model.
                        </div>

                        <h3 style={{ fontSize: '16px', marginBottom: '12px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <TrendingUp size={16} /> Why & How It Works
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', marginBottom: '12px' }}>
                            <strong>Why use it?</strong> Algorithms like XGBoost dominate data science competitions because they are highly accurate and don't require massive "deep learning" networks.
                        </p>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', marginBottom: '8px' }}>
                            <strong>How to read the graph:</strong>
                        </p>
                        <ul style={{ paddingLeft: '20px', color: 'var(--text-dim)', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0, marginBottom: '24px' }}>
                            <li><strong>1. Click Train:</strong> A simple line splits the data.</li>
                            <li><strong>2. Find Mistakes:</strong> Points on the "wrong" side of the line are mistakes.</li>
                            <li><strong>3. Grow Points:</strong> Mistake points get <strong style={{color: 'var(--text-primary)'}}>BIGGER</strong> (they gain "weight").</li>
                            <li><strong>4. Learn from Mistakes:</strong> The next learner is forced to focus on those big points!</li>
                        </ul>

                        <h3 style={{ fontSize: '16px', marginBottom: '12px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Globe size={16} /> Real-World Example
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', marginBottom: '8px' }}>
                            <strong>Spam Email Detection:</strong>
                        </p>
                        <ul style={{ paddingLeft: '20px', color: 'var(--text-dim)', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0 }}>
                            <li><strong>AI 1:</strong> Blocks emails with the word "FREE!". (Catches 50% of spam but misses tricky ones).</li>
                            <li><strong>AI 2:</strong> Studies <strong>only</strong> the emails AI 1 missed. It starts blocking weird sender addresses.</li>
                            <li><strong>AI 3:</strong> Studies the emails <strong>both</strong> missed. It blocks emails with too many emojis "🚨🤑".</li>
                        </ul>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6', marginTop: '12px' }}>
                            Individually, these rules are too weak. But stacked together in an ensemble, they form an <strong style={{color: 'var(--accent-warning)'}}>invincible spam filter!</strong>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Boosting;
