import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, X } from 'lucide-react';

const GlossaryCard = ({ term, what, why, how }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ position: 'relative', display: 'inline-block', marginLeft: '8px' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-primary)',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    opacity: 0.7
                }}
            >
                <HelpCircle size={14} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="glass-card"
                        style={{
                            position: 'absolute',
                            bottom: '100%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '320px',
                            padding: '20px',
                            marginBottom: '12px',
                            zIndex: 2000,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            border: '1px solid var(--accent-primary)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--accent-primary)', fontFamily: 'Outfit' }}>{term}</h3>
                            <X size={16} style={{ cursor: 'pointer', color: 'var(--text-dim)' }} onClick={() => setIsOpen(false)} />
                        </div>

                        <div style={{ fontSize: '13px' }}>
                            <p style={{ margin: '0 0 8px 0' }}><strong>🔍 What?</strong> {what}</p>
                            <p style={{ margin: '0 0 8px 0' }}><strong>🎯 Why?</strong> {why}</p>
                            <p style={{ margin: '0 0 0 0' }}><strong>⚙️ How?</strong> {how}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GlossaryCard;
