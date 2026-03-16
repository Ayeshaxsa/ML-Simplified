import React from 'react';
import { motion } from 'framer-motion';
import { History, Calendar, Cpu, Brain, Zap, Sparkles } from 'lucide-react';

const MLHistory = () => {
    const events = [
        {
            year: '1950',
            title: 'The Turing Test',
            description: 'Alan Turing proposes the question: "Can machines think?" and creates a benchmark for machine intelligence.',
            icon: <HelpCircle size={24} />,
            color: 'var(--accent-primary)'
        },
        {
            year: '1957',
            title: 'The Perceptron',
            description: 'Frank Rosenblatt invents the Perceptron, the first neural network to actually be implemented in hardware.',
            icon: <Cpu size={24} />,
            color: 'var(--accent-secondary)'
        },
        {
            year: '1986',
            title: 'Backpropagation',
            description: 'Geoffrey Hinton and colleagues popularize backpropagation, allowing neural networks to learn deep features.',
            icon: <History size={24} />,
            color: 'var(--accent-warning)'
        },
        {
            year: '1997',
            title: 'Deep Blue Wins',
            description: 'IBM\'s Deep Blue beats Garry Kasparov at chess, proving machines can master complex human strategies.',
            icon: <Zap size={24} />,
            color: 'var(--accent-danger)'
        },
        {
            year: '2012',
            title: 'The AlexNet Moment',
            description: 'Deep Learning dominates the ImageNet challenge, starting the modern AI revolution we see today.',
            icon: <Sparkles size={24} />,
            color: 'var(--accent-secondary)'
        },
        {
            year: '2023+',
            title: 'Generative AI',
            description: 'Large Language Models like GPT-4 reach millions, changing how we write code, art, and everything in between.',
            icon: <Brain size={24} />,
            color: 'var(--accent-primary)'
        }
    ];

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <History size={48} color="var(--accent-primary)" style={{ marginBottom: '24px' }} />
                <h1 style={{ fontFamily: 'Outfit', fontSize: '42px', marginBottom: '16px' }}>The Evolution of Intelligence</h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '18px' }}>How we taught math to act like a mind.</p>
            </div>

            <div style={{ position: 'relative', paddingLeft: '40px' }}>
                {/* TIMELINE LINE */}
                <div style={{
                    position: 'absolute',
                    left: '18px',
                    top: '0',
                    bottom: '0',
                    width: '2px',
                    background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), transparent)',
                    opacity: 0.3
                }} />

                {events.map((event, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                        style={{
                            padding: '30px',
                            marginBottom: '40px',
                            position: 'relative',
                            background: 'rgba(255,255,255,0.02)'
                        }}
                    >
                        {/* DOT */}
                        <div style={{
                            position: 'absolute',
                            left: '-32px',
                            top: '35px',
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            background: 'var(--bg-primary)',
                            border: `3px solid ${event.color}`,
                            zIndex: 2
                        }} />

                        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                            <div style={{
                                padding: '12px',
                                borderRadius: '12px',
                                background: 'rgba(255,255,255,0.05)',
                                color: event.color
                            }}>
                                {event.icon || <Calendar size={24} />}
                            </div>
                            <div>
                                <div style={{ fontSize: '12px', fontWeight: 'bold', color: event.color, textTransform: 'uppercase', marginBottom: '8px' }}>{event.year}</div>
                                <h3 style={{ fontSize: '22px', fontFamily: 'Outfit', color: 'var(--text-primary)', marginBottom: '12px' }}>{event.title}</h3>
                                <p style={{ color: 'var(--text-dim)', lineHeight: '1.6', margin: 0 }}>{event.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div style={{ marginTop: '100px', textAlign: 'center', opacity: 0.5 }}>
                <p>History is still being written...</p>
            </div>
        </div>
    );
};

// Simple HelpCircle fallback since I used it above
const HelpCircle = ({ size }) => <span style={{ fontSize: size }}>?</span>;

export default MLHistory;
