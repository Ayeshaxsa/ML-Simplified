import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Formula from '../components/math/Formula';
import { Table, GitBranch, Zap, Play, RefreshCcw, HelpCircle, AlertCircle, BookOpen, ChevronRight } from 'lucide-react';

const DecisionTrees = () => {
    const [testInput, setTestInput] = useState({ outlook: 'Sunny', humidity: 'High', wind: 'Low' });
    const [data] = useState([
        { outlook: 'Sunny', humidity: 'High', wind: 'Low', hike: 'No' },
        { outlook: 'Sunny', humidity: 'Normal', wind: 'Low', hike: 'Yes' },
        { outlook: 'Sunny', humidity: 'Normal', wind: 'High', hike: 'No' },
        { outlook: 'Overcast', humidity: 'High', wind: 'Low', hike: 'Yes' },
        { outlook: 'Rainy', humidity: 'High', wind: 'Low', hike: 'No' },
        { outlook: 'Rainy', humidity: 'Normal', wind: 'High', hike: 'No' },
        { outlook: 'Overcast', humidity: 'Normal', wind: 'High', hike: 'Yes' },
        { outlook: 'Sunny', humidity: 'High', wind: 'High', hike: 'No' },
    ]);

    const [isSolving, setIsSolving] = useState(false);
    const [treeStep, setTreeStep] = useState(0); // 0: Start, 1: Root Split, 2: Sun Split, 3: Finale
    const [messiness, setMessiness] = useState(1.0);

    const solveStep = () => {
        if (treeStep === 0) {
            setTreeStep(1);
            setMessiness(0.7);
        } else if (treeStep === 1) {
            setTreeStep(2);
            setMessiness(0.3);
        } else if (treeStep === 2) {
            setTreeStep(3);
            setMessiness(0);
            setIsSolving(false);
        }
    };

    useEffect(() => {
        let interval;
        if (isSolving && treeStep < 3) {
            interval = setInterval(solveStep, 1500);
        }
        return () => clearInterval(interval);
    }, [isSolving, treeStep]);

    const reset = () => {
        setTreeStep(0);
        setMessiness(1.0);
        setIsSolving(false);
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
                    <h1 style={{ fontFamily: 'Outfit', fontSize: '32px', color: 'var(--text-primary)', margin: 0 }}>
                        Decision Trees
                    </h1>
                    <button
                        onClick={() => window.open('/deep-dive/decision-trees', '_blank')}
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
                <p style={{ color: 'var(--text-dim)' }}>Watch how the machine builds a Flowchart to make decisions.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>

                {/* LEFT: DATA & ENTROPY */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>

                    {/* DATA TABLE */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-primary)' }}>
                            <Table size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Hiking Data</h3>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ fontSize: '11px', color: 'var(--text-dim)', borderBottom: '1px solid var(--border-glass)' }}>
                                    <th style={{ padding: '8px' }}>Outlook</th>
                                    <th style={{ padding: '8px' }}>Humidity</th>
                                    <th style={{ padding: '8px' }}>Wind</th>
                                    <th style={{ padding: '8px' }}>Go Hike?</th>
                                </tr>
                            </thead>
                            <tbody className="mono">
                                {data.map((d, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.outlook}</td>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.humidity}</td>
                                        <td style={{ padding: '8px', fontSize: '13px' }}>{d.wind}</td>
                                        <td style={{ padding: '8px', fontSize: '13px', color: d.hike === 'Yes' ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>{d.hike}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* MESSINESS (ENTROPY) METER */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-warning)' }}>
                            <AlertCircle size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Messiness (Entropy)</h3>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--accent-warning)', marginBottom: '8px' }}>
                                {(messiness * 100).toFixed(0)}%
                            </div>
                            <div style={{ height: '12px', background: 'var(--bg-primary)', borderRadius: '10px', overflow: 'hidden', marginBottom: '12px' }}>
                                <motion.div
                                    animate={{ width: `${messiness * 100}%` }}
                                    style={{ height: '100%', background: 'var(--accent-warning)' }}
                                />
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                                The goal is 0% messiness—meaning our decision groups are perfectly pure.
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT: THE GROWING TREE */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                    <div className="glass-card" style={{ minHeight: '480px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                        <AnimatePresence mode="wait">
                            {treeStep === 0 && (
                                <motion.div key="step0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
                                    <h4 style={{ color: 'var(--text-dim)', marginBottom: '20px' }}>Start with one question:</h4>
                                    <div className="glass-card" style={{ padding: '20px', border: '2px dashed var(--border-glass)', borderRadius: '50%' }}>
                                        <HelpCircle size={40} className="text-accent-primary" />
                                    </div>
                                    <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>Click Solve to find the best question.</p>
                                </motion.div>
                            )}

                            {treeStep >= 1 && (
                                <motion.div key="step1" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ width: '100%', padding: '20px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scale: '0.9' }}>
                                        {/* ROOT NODE: OUTLOOK */}
                                        <div className="glass-card" style={{ padding: '10px 20px', border: '1px solid var(--accent-primary)', background: 'rgba(99, 102, 241, 0.1)', fontSize: '14px' }}>
                                            Outlook?
                                        </div>

                                        <div style={{ display: 'flex', gap: '40px', marginTop: '30px', position: 'relative' }}>
                                            {/* Branch Lines for Outlook */}
                                            <svg style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', width: '300px', height: '30px', overflow: 'visible', zIndex: -1 }}>
                                                <line x1="150" y1="0" x2="30" y2="30" stroke="var(--border-glass)" strokeWidth="1" />
                                                <line x1="150" y1="0" x2="150" y2="30" stroke="var(--border-glass)" strokeWidth="1" />
                                                <line x1="150" y1="0" x2="270" y2="30" stroke="var(--border-glass)" strokeWidth="1" />
                                            </svg>

                                            {/* SUNNY BRANCH */}
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <span style={{ fontSize: '10px', color: 'var(--accent-warning)', marginBottom: '5px' }}>Sunny</span>
                                                {treeStep === 1 ? (
                                                    <div className="glass-card" style={{ padding: '8px 16px', border: '1px dashed var(--accent-warning)', fontSize: '12px' }}>?</div>
                                                ) : (
                                                    <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card" style={{ padding: '10px 16px', border: '1px solid var(--accent-secondary)', background: 'rgba(16, 185, 129, 0.1)', fontSize: '13px' }}>
                                                        Humidity?
                                                    </motion.div>
                                                )}

                                                {treeStep >= 2 && (
                                                    <div style={{ display: 'flex', gap: '20px', marginTop: '20px', position: 'relative' }}>
                                                        <svg style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', width: '80px', height: '20px', overflow: 'visible', zIndex: -1 }}>
                                                            <line x1="40" y1="0" x2="0" y2="20" stroke="var(--border-glass)" strokeWidth="1" />
                                                            <line x1="40" y1="0" x2="80" y2="20" stroke="var(--border-glass)" strokeWidth="1" />
                                                        </svg>
                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                            <span style={{ fontSize: '8px', color: 'var(--text-dim)' }}>High</span>
                                                            <div className="glass-card" style={{ padding: '8px 12px', border: '1px solid var(--accent-danger)', color: 'var(--accent-danger)', fontSize: '11px', fontWeight: 'bold' }}>NO</div>
                                                        </div>
                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                            <span style={{ fontSize: '8px', color: 'var(--text-dim)' }}>Normal</span>
                                                            {treeStep === 2 ? (
                                                                <div className="glass-card" style={{ padding: '8px 12px', border: '1px dashed var(--text-dim)', fontSize: '11px' }}>?</div>
                                                            ) : (
                                                                <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                    <div className="glass-card" style={{ padding: '8px 12px', border: '1px solid var(--accent-warning)', background: 'rgba(245, 158, 11, 0.1)', fontSize: '11px' }}>Wind?</div>
                                                                    <div style={{ display: 'flex', gap: '15px', marginTop: '15px', position: 'relative' }}>
                                                                        <svg style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', width: '40px', height: '15px', overflow: 'visible', zIndex: -1 }}>
                                                                            <line x1="20" y1="0" x2="0" y2="15" stroke="var(--border-glass)" strokeWidth="1" />
                                                                            <line x1="20" y1="0" x2="40" y2="15" stroke="var(--border-glass)" strokeWidth="1" />
                                                                        </svg>
                                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                            <span style={{ fontSize: '8px', color: 'var(--text-dim)' }}>High</span>
                                                                            <div className="glass-card" style={{ padding: '6px 10px', border: '1px solid var(--accent-danger)', color: 'var(--accent-danger)', fontSize: '10px', fontWeight: 'bold' }}>NO</div>
                                                                        </div>
                                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                                            <span style={{ fontSize: '8px', color: 'var(--text-dim)' }}>Low</span>
                                                                            <div className="glass-card" style={{ padding: '6px 10px', border: '1px solid var(--accent-secondary)', color: 'var(--accent-secondary)', fontSize: '10px', fontWeight: 'bold' }}>YES</div>
                                                                        </div>
                                                                    </div>
                                                                </motion.div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* OVERCAST BRANCH */}
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <span style={{ fontSize: '10px', color: 'var(--text-dim)', marginBottom: '5px' }}>Overcast</span>
                                                <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card" style={{ padding: '10px 16px', border: '1px solid var(--accent-secondary)', color: 'var(--accent-secondary)', fontWeight: 'bold', fontSize: '13px' }}>
                                                    YES
                                                </motion.div>
                                            </div>

                                            {/* RAINY BRANCH */}
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                <span style={{ fontSize: '10px', color: 'var(--accent-primary)', marginBottom: '5px' }}>Rainy</span>
                                                <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="glass-card" style={{ padding: '10px 16px', border: '1px solid var(--accent-danger)', color: 'var(--accent-danger)', fontWeight: 'bold', fontSize: '13px' }}>
                                                    NO
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div style={{ position: 'absolute', bottom: '24px' }}>
                            <button
                                onClick={() => (treeStep === 2 ? reset() : setIsSolving(!isSolving))}
                                style={{
                                    padding: '12px 32px',
                                    background: isSolving ? 'var(--accent-danger)' : 'var(--accent-primary)',
                                    color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', gap: '10px'
                                }}
                            >
                                {treeStep === 3 ? <RefreshCcw size={18} /> : (isSolving ? <Zap size={18} /> : <Play size={18} />)}
                                {treeStep === 3 ? "Reset Story" : (isSolving ? "Solving..." : "Start Building Tree")}
                            </button>
                        </div>
                    </div>

                    {/* DECISION LOGIC BOX */}
                    <div className="glass-card" style={{ padding: '24px', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-secondary)' }}>
                            <GitBranch size={18} />
                            <h3 style={{ fontSize: '14px', margin: 0, textTransform: 'uppercase' }}>Why this split?</h3>
                        </div>
                        <AnimatePresence mode="wait">
                            {treeStep === 0 && <p key="l0" style={{ fontSize: '14px', color: 'var(--text-dim)' }}>Waiting for the machine to find the first question...</p>}
                            {treeStep === 1 && (
                                <motion.p key="l1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    The machine starts with <strong>"Outlook"</strong>. Overcast is perfectly pure (always YES), but "Sunny" still has mixed answers.
                                </motion.p>
                            )}
                            {treeStep === 2 && (
                                <motion.p key="l2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    Now we dive deeper into the <strong>Sunny</strong> days. It splits on <strong>Humidity</strong> next.
                                </motion.p>
                            )}
                            {treeStep >= 3 && (
                                <motion.p key="l3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                                    Tree Complete. By checking <strong>Wind</strong> as a final step, every possible day now has a clear YES or NO answer.
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* NEW INTERACTIVE PREDICTION SECTION */}
            <AnimatePresence>
                {treeStep >= 3 && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card"
                        style={{ marginTop: '40px', padding: '40px' }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '24px', fontFamily: 'Outfit', marginBottom: '8px' }}>Predict with your Tree</h3>
                            <p style={{ color: 'var(--text-dim)' }}>Input new conditions to see the model's decision path.</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
                            {[
                                { label: 'Outlook', key: 'outlook', options: ['Sunny', 'Overcast', 'Rainy'] },
                                { label: 'Humidity', key: 'humidity', options: ['High', 'Normal'] },
                                { label: 'Wind', key: 'wind', options: ['High', 'Low'] }
                            ].map(field => (
                                <div key={field.key}>
                                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-dim)', marginBottom: '8px', textTransform: 'uppercase' }}>{field.label}</label>
                                    <select
                                        value={testInput[field.key] || field.options[0]}
                                        onChange={(e) => setTestInput({ ...testInput, [field.key]: e.target.value })}
                                        style={{ width: '100%', background: 'var(--bg-primary)', border: '1px solid var(--border-glass)', padding: '12px', borderRadius: '10px', color: 'white' }}
                                    >
                                        {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                </div>
                            ))}
                        </div>

                        {(() => {
                            const { outlook, humidity, wind } = testInput;
                            let decision = "Calculating...";
                            let path = [];

                            if (outlook === 'Overcast') {
                                decision = "YES (Go Hike!)";
                                path = ["Outlook: Overcast"];
                            } else if (outlook === 'Rainy') {
                                decision = "NO (Stay Home)";
                                path = ["Outlook: Rainy"];
                            } else {
                                path.push("Outlook: Sunny");
                                if (humidity === 'High') {
                                    decision = "NO (Stay Home)";
                                    path.push("Humidity: High");
                                } else {
                                    path.push("Humidity: Normal");
                                    if (wind === 'High') {
                                        decision = "NO (Stay Home)";
                                        path.push("Wind: High");
                                    } else {
                                        decision = "YES (Go Hike!)";
                                        path.push("Wind: Low");
                                    }
                                }
                            }

                            return (
                                <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.02)', padding: '32px', borderRadius: '20px', border: '1px solid var(--border-glass)' }}>
                                    <div style={{ fontSize: '12px', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '16px' }}>Decision Path</div>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
                                        {path.map((p, i) => (
                                            <React.Fragment key={i}>
                                                <div style={{ fontSize: '14px', color: 'var(--accent-primary)', fontWeight: 'bold' }}>{p}</div>
                                                {i < path.length - 1 && <ChevronRight size={14} color="var(--text-dim)" />}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                    <div style={{ fontSize: '42px', fontWeight: 'bold', color: decision.startsWith('YES') ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}>
                                        {decision}
                                    </div>
                                </div>
                            );
                        })()}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DecisionTrees;
