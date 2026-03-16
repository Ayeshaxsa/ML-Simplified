import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, subtitle, icon, tag, children, id }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{
                padding: '36px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Visual Accent Decoration */}
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '150px',
                height: '150px',
                background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
                pointerEvents: 'none'
            }} />

            <header style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            color: 'var(--accent-primary)',
                            background: 'rgba(99, 102, 241, 0.1)',
                            padding: '8px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {icon}
                        </div>
                        <h2 style={{ fontSize: '24px', margin: 0 }}>{title}</h2>
                    </div>
                    {tag && (
                        <span style={{
                            fontSize: '10px',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            padding: '4px 8px',
                            borderRadius: '6px',
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-glass)'
                        }}>
                            {tag}
                        </span>
                    )}
                </div>
                <p style={{
                    fontSize: '15.5px',
                    color: 'var(--text-secondary)',
                    margin: 0,
                    maxWidth: '800px',
                    fontWeight: '400'
                }}>
                    {subtitle}
                </p>
            </header>

            <div style={{
                height: '1px',
                width: '100%',
                background: 'linear-gradient(90deg, var(--border-glass) 0%, transparent 100%)'
            }} />

            <div style={{ position: 'relative' }}>
                {children}
            </div>
        </motion.section>
    );
};

export default Section;
