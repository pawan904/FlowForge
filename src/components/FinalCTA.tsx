import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function FinalCTA() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="pricing" aria-labelledby="cta-heading" className="py-24 lg:py-32" style={{ background: 'var(--bg-secondary)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center" ref={ref}>
                <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="relative">
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 -inset-y-16 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(79,99,232,0.08) 0%, transparent 70%)' }}
                    />
                    <p className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: 'var(--accent)' }}>
                        Get Started
                    </p>
                    <h2 id="cta-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
                        Your workflows shouldn't depend on manual follow-ups.
                    </h2>
                    <p className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10" style={{ color: 'var(--text-secondary)' }}>
                        Build the process once. Give your team a clearer way to run it — without the overhead of scripting, debugging, or chasing status updates.
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                        <button
                            className="group flex items-center justify-center gap-2 px-8 py-4 text-white font-medium rounded-xl transition-all duration-200 text-base cursor-pointer hover:opacity-90"
                            style={{ background: 'var(--accent)' }}
                            aria-label="Start building your first workflow for free"
                        >
                            Start Building Free
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </button>
                        <button
                            onClick={() => { document.querySelector('#showcase')?.scrollIntoView({ behavior: 'smooth' }); }}
                            className="flex items-center justify-center gap-2 px-8 py-4 font-medium rounded-xl transition-all duration-200 text-base cursor-pointer hover:opacity-90"
                            style={{ color: 'var(--text-primary)', border: '1px solid var(--border)', background: 'var(--bg-card)' }}
                            aria-label="Explore the FlowForge product showcase"
                        >
                            Explore the Product
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </div>
                    <p className="text-sm mt-6" style={{ color: 'var(--text-secondary)' }}>No credit card required</p>
                </motion.div>
            </div>
        </section>
    );
}
