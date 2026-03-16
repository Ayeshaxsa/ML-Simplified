import React from 'react';
import { Target, Zap, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ConceptPrimer = () => {
    const concepts = [
        {
            title: "1. The Mistake Score (MSE Loss)",
            icon: <Target className="text-rose-500" size={24} />,
            what: "A number that tells the machine: 'You are currently 40 units away from the truth.'",
            does: "It measures the vertical distance from every dot to your line and squares it.",
            why: "Think of it as a GPS distance. Without it, the machine wouldn't know if its current guess is 'warm' or 'cold'."
        },
        {
            title: "2. The Nudge (Gradient Step)",
            icon: <Zap className="text-amber-500" size={24} />,
            what: "A tiny correction to the line's slope or position.",
            does: "It uses math to say: 'If you tilt the line +0.01 degrees, your Mistake Score will go down.'",
            why: "We take small nudges so the machine doesn't 'over-react' and miss the best-fitting line entirely."
        },
        {
            title: "3. The Study Session (Epoch)",
            icon: <Clock className="text-indigo-500" size={24} />,
            what: "One full pass through your entire collection of data points.",
            does: "After every session, the machine performs one 'Nudge' to get slightly smarter.",
            why: "Just like a student, the machine needs to revisit the material hundreds of times (epochs) to fully grasp the pattern."
        }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
            <div className="glass-card" style={{ padding: '32px', borderLeft: '4px solid var(--accent-primary)' }}>
                <h2 style={{ fontSize: '22px', margin: '0 0 12px 0', fontFamily: 'Outfit' }}>How a Machine 'Learns'</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '15px', margin: 0 }}>
                    Learning isn't magic—it's a cycle of <strong>measuring</strong> a mistake, <strong>calculating</strong> a correction, and <strong>repeating</strong> until the mistake is as close to zero as possible.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {concepts.map((c, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                        style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '10px' }}>
                                {c.icon}
                            </div>
                            <h3 style={{ fontSize: '16px', margin: 0 }}>{c.title}</h3>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ fontSize: '13px' }}>
                                <span style={{ color: 'var(--accent-primary)', fontWeight: '700', fontSize: '10px', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>What it is</span>
                                <p style={{ margin: 0, color: 'var(--text-primary)' }}>{c.what}</p>
                            </div>
                            <div style={{ fontSize: '13px' }}>
                                <span style={{ color: 'var(--accent-secondary)', fontWeight: '700', fontSize: '10px', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>What it does</span>
                                <p style={{ margin: 0, color: 'var(--text-primary)' }}>{c.does}</p>
                            </div>
                            <div style={{ fontSize: '13px' }}>
                                <span style={{ color: 'var(--accent-warning)', fontWeight: '700', fontSize: '10px', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Why we need it</span>
                                <p style={{ margin: 0, color: 'var(--text-secondary)', fontStyle: 'italic' }}>{c.why}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ConceptPrimer;
