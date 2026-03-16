import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Award, Zap, BookOpen, Target, ArrowRight, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const MasteryOverlay = ({ w, b, iterations, mse, onReset }) => {
    useEffect(() => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#6366f1', '#10b981', '#f59e0b']
        });
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
            style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                right: '20px',
                bottom: '20px',
                zIndex: 5000,
                background: 'rgba(10, 10, 12, 0.95)',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                border: '2px solid var(--accent-secondary)',
                backdropFilter: 'blur(20px)'
            }}
        >
            <div style={{
                background: 'rgba(16, 185, 129, 0.1)',
                padding: '20px',
                borderRadius: '50%',
                marginBottom: '24px',
                border: '1px solid var(--accent-secondary)'
            }}>
                <Award size={48} className="text-emerald-500" />
            </div>

            <h2 style={{ fontSize: '32px', fontFamily: 'Outfit', color: 'var(--text-primary)', margin: '0 0 12px 0' }}>Training Mastery Reached!</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '16px', marginBottom: '40px' }}>
                The machine has finished studying. It has found the "Best Fit Line" using First Principles.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', width: '100%', maxWidth: '800px', marginBottom: '40px' }}>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ fontSize: '12px', color: 'var(--accent-primary)', marginBottom: '8px' }}>THE RESULTS</h4>
                    <div style={{ fontSize: '20px', className: 'mono' }}>y = {w.toFixed(2)}x + {b.toFixed(2)}</div>
                </div>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ fontSize: '12px', color: 'var(--accent-warning)', marginBottom: '8px' }}>SESSIONS</h4>
                    <div style={{ fontSize: '20px', className: 'mono' }}>{iterations} Epochs</div>
                </div>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ fontSize: '12px', color: 'var(--accent-secondary)', marginBottom: '8px' }}>FINAL ERROR</h4>
                    <div style={{ fontSize: '20px', className: 'mono' }}>{mse.toFixed(4)}</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', textAlign: 'left', width: '100%', maxWidth: '900px' }}>
                <div>
                    <h5 style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Zap size={16} /> How it happened?
                    </h5>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        Every study session, the machine added up all its mistakes and used <strong>Gradients</strong> to "nudge" the line. It wasn't guessing; it was following the mathematical slope down to the lowest error.
                    </p>
                </div>
                <div>
                    <h5 style={{ color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Target size={16} /> Why did it stop?
                    </h5>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        The machine reached a <strong>Local Minimum</strong>. At this point, any further nudges would actually *increase* the mistake score. The line is now perfectly balanced between all dots.
                    </p>
                </div>
                <div>
                    <h5 style={{ color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <BookOpen size={16} /> What does it mean?
                    </h5>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        We've turned raw dots into a <strong>Mathematical Rule</strong>. You can now predict the Y for an X you haven't even seen yet. That is Essence of Learning.
                    </p>
                </div>
            </div>

            <button
                onClick={onReset}
                style={{
                    marginTop: '40px',
                    padding: '12px 32px',
                    background: 'var(--accent-primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '30px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)'
                }}
            >
                <RotateCcw size={18} />
                Reset to Reveal Logic Again
            </button>
        </motion.div>
    );
};

export default MasteryOverlay;
