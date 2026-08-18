import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitBranch, Cpu, Activity, Users } from 'lucide-react';

const features = [
    { icon: <GitBranch className="w-5 h-5" />, title: 'Visual Builder', description: 'Design workflows visually — connect triggers, actions, and logic without managing complicated configuration scripts.', color: '#4F63E8' },
    { icon: <Cpu className="w-5 h-5" />, title: 'Intelligent Automation', description: 'Use AI-assisted steps to classify, transform, and route information as it moves through your workflow.', color: '#8B5CF6' },
    { icon: <Activity className="w-5 h-5" />, title: 'Real-Time Monitoring', description: 'See exactly where each workflow is running, waiting, or failing. Get visibility into every execution as it happens.', color: '#0EA5E9' },
    { icon: <Users className="w-5 h-5" />, title: 'Built for Teams', description: 'Share workflows with your team, set permissions, and keep processes understandable and maintainable at scale.', color: '#22C55E' },
];

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function ProductValue() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="features" aria-labelledby="features-heading" className="py-24 lg:py-32" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                    ref={ref}
                >
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                        Capabilities
                    </p>
                    <h2 id="features-heading" className="text-3xl sm:text-4xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                        Everything your workflow needs.
                    </h2>
                </motion.div>

                {/* Feature grid — flush border-isolated panels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden" style={{ background: 'var(--border)' }}>
                    {features.map((feature, i) => (
                        <motion.article
                            key={feature.title}
                            custom={i}
                            variants={cardVariants}
                            initial="hidden"
                            animate={inView ? 'show' : 'hidden'}
                            className="group relative flex flex-col gap-4 p-6 transition-colors duration-200"
                            style={{ background: 'var(--bg-secondary)' }}
                            onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-card)')}
                            onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                        >
                            {/* Hover top accent */}
                            <div
                                className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
                                aria-hidden="true"
                            />
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: `${feature.color}18`, color: feature.color }}
                                aria-hidden="true"
                            >
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{feature.title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
