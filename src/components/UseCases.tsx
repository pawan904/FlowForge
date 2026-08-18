import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitMerge, UserCheck, RefreshCw, ClipboardCheck } from 'lucide-react';

const useCases = [
    { icon: <GitMerge className="w-5 h-5" />, title: 'Lead Routing', description: 'Automatically qualify, score, and route incoming leads to the right sales team member based on defined criteria — no manual triage required.', color: '#4F63E8' },
    { icon: <UserCheck className="w-5 h-5" />, title: 'Customer Onboarding', description: 'Trigger personalized onboarding sequences the moment a customer signs up. Guide them from signup to activation without manual follow-up.', color: '#8B5CF6' },
    { icon: <RefreshCw className="w-5 h-5" />, title: 'Data Synchronization', description: 'Keep your CRM, databases, and tools in sync automatically. FlowForge handles the mapping, transformation, and timing — continuously.', color: '#0EA5E9' },
    { icon: <ClipboardCheck className="w-5 h-5" />, title: 'Internal Approvals', description: 'Replace email chains with structured approval workflows. Route requests, track decisions, and notify the right people at the right step.', color: '#22C55E' },
];

export default function UseCases() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="use-cases" aria-labelledby="usecases-heading" className="py-24 lg:py-32" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-start">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55 }} className="lg:sticky lg:top-24">
                        <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>Use Cases</p>
                        <h2 id="usecases-heading" className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
                            Automate the work that slows your team down.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            FlowForge works across the operational workflows your team runs every day — without requiring custom scripts or engineering support.
                        </p>
                    </motion.div>

                    <div className="flex flex-col gap-3 sm:gap-4">
                        {useCases.map((uc, i) => (
                            <motion.article
                                key={uc.title}
                                initial={{ opacity: 0, x: 20 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                                className="group flex gap-4 p-4 sm:p-5 rounded-xl transition-all duration-200"
                                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.borderColor = 'var(--accent-dim)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-secondary)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 group-hover:scale-110"
                                    style={{ background: `${uc.color}18`, color: uc.color }}
                                    aria-hidden="true"
                                >
                                    {uc.icon}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-sm sm:text-base font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>{uc.title}</h3>
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{uc.description}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
