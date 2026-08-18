import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Pencil, Zap, MonitorCheck } from 'lucide-react';

const steps = [
    {
        number: '01',
        icon: <Pencil className="w-5 h-5" />,
        title: 'Design',
        description: 'Map your process visually. Connect steps with a drag-and-drop canvas that makes even complex workflows easy to understand at a glance.',
        color: 'var(--accent)',
    },
    {
        number: '02',
        icon: <Zap className="w-5 h-5" />,
        title: 'Automate',
        description: 'Connect actions, conditional logic, and AI-powered steps. Set triggers, branching rules, and let the system handle execution reliably.',
        color: '#8B5CF6',
    },
    {
        number: '03',
        icon: <MonitorCheck className="w-5 h-5" />,
        title: 'Monitor',
        description: 'Track every run in real time from one workspace. See execution state, duration, and any errors — without digging through logs.',
        color: '#0EA5E9',
    },
];

export default function HowItWorks() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="how-it-works" aria-labelledby="how-heading" className="py-24 lg:py-32" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                        How It Works
                    </p>
                    <h2 id="how-heading" className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                        From idea to automated system <span className="block sm:inline">in three steps.</span>
                    </h2>
                </motion.div>

                {/* Steps grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 relative">
                    <div
                        className="hidden md:block absolute top-[30px] left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px"
                        style={{ background: 'linear-gradient(to right, rgba(79,99,232,0.3) 0%, rgba(139,92,246,0.3) 50%, rgba(14,165,233,0.3) 100%)' }}
                        aria-hidden="true"
                    />

                    {steps.map((step, i) => (
                        <motion.article
                            key={step.number}
                            initial={{ opacity: 0, y: 32 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="relative flex flex-col md:items-center md:text-center gap-0 px-4 sm:px-8 py-4 md:py-0"
                        >
                            <div className="flex md:flex-col md:items-center gap-4 md:gap-0">
                                <div
                                    className="relative w-14 h-14 shrink-0 rounded-full border-2 flex items-center justify-center z-10 md:mb-6"
                                    style={{ borderColor: step.color, color: step.color, background: 'var(--bg-primary)' }}
                                    aria-hidden="true"
                                >
                                    {step.icon}
                                    <span
                                        className="absolute inset-0 rounded-full opacity-20"
                                        style={{ boxShadow: `0 0 20px ${step.color}` }}
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <p className="text-xs font-mono font-bold mb-1.5 tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                                        {step.number}
                                    </p>
                                    <h3 className="text-lg sm:text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                                        {step.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed md:max-w-[240px]" style={{ color: 'var(--text-secondary)' }}>
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {i < steps.length - 1 && (
                                <div
                                    className="md:hidden w-px h-8 mt-4 ml-7"
                                    style={{ background: 'linear-gradient(to bottom, var(--border), transparent)' }}
                                    aria-hidden="true"
                                />
                            )}
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
