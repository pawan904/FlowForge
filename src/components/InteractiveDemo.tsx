import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, RotateCcw, CheckCircle2, Zap, Cpu, Search, BrainCircuit, Loader2 } from 'lucide-react';

/* --- Enums & Types --- */
type OverallState = 'idle' | 'running' | 'done';
type NodeState = 'pending' | 'active' | 'complete' | 'idle';

interface InteractiveNode {
    id: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
    durationMs: number;
}

const stepsData: InteractiveNode[] = [
    { id: '1', title: 'Webhook Trigger', desc: 'Receives new lead payload', icon: <Zap className="w-5 h-5" />, durationMs: 600 },
    { id: '2', title: 'Data Enrichment', desc: 'Fetches company size & revenue', icon: <Search className="w-5 h-5" />, durationMs: 1200 },
    { id: '3', title: 'AI Classification', desc: 'Scores lead intent (High/Med/Low)', icon: <BrainCircuit className="w-5 h-5" />, durationMs: 1500 },
    { id: '4', title: 'Routing Action', desc: 'Assigns to Enterprise AE', icon: <Cpu className="w-5 h-5" />, durationMs: 600 },
];

export default function InteractiveDemo() {
    const [overallState, setOverallState] = useState<OverallState>('idle');
    const [nodeStates, setNodeStates] = useState<Record<string, NodeState>>({
        '1': 'idle', '2': 'idle', '3': 'idle', '4': 'idle',
    });
    const timersRef = useRef<number[]>([]);

    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    // Cleanup timeouts on unmount
    useEffect(() => {
        return () => timersRef.current.forEach(clearTimeout);
    }, []);

    const handleRun = () => {
        if (overallState === 'running') return;

        // Clear old timers
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];

        // Reset state
        setOverallState('running');
        setNodeStates({ '1': 'pending', '2': 'pending', '3': 'pending', '4': 'pending' });

        let accumulatedDelay = 0;

        stepsData.forEach((step, index) => {
            // 1. Set to Active
            const t1 = window.setTimeout(() => {
                setNodeStates(prev => ({ ...prev, [step.id]: 'active' }));
            }, accumulatedDelay);
            timersRef.current.push(t1);

            accumulatedDelay += step.durationMs;

            // 2. Set to Complete
            const t2 = window.setTimeout(() => {
                setNodeStates(prev => ({ ...prev, [step.id]: 'complete' }));

                // If it's the last node, mark overall as done
                if (index === stepsData.length - 1) {
                    setOverallState('done');
                }
            }, accumulatedDelay);
            timersRef.current.push(t2);

            // Small pause before next node starts
            accumulatedDelay += 200;
        });
    };

    const handleReset = () => {
        timersRef.current.forEach(clearTimeout);
        timersRef.current = [];
        setOverallState('idle');
        setNodeStates({ '1': 'idle', '2': 'idle', '3': 'idle', '4': 'idle' });
    };

    return (
        <section id="demo" className="py-24 lg:py-32" style={{ background: 'var(--bg-primary)' }}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                        Interactive Preview
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                        Run the workflow yourself.
                    </h2>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        This is a front-end simulation showing how a workflow would progress step by step.
                    </p>
                </motion.div>

                {/* Demo App Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-2xl overflow-hidden shadow-2xl"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                    {/* Top Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
                        <div className="flex items-center gap-4">
                            <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Customer Onboarding</h3>

                            {/* Status Badge */}
                            <div
                                className="px-2.5 py-1 text-xs font-medium rounded-full transition-colors duration-300"
                                style={{
                                    color: overallState === 'running' ? 'var(--warning)' : overallState === 'done' ? 'var(--success)' : 'var(--text-secondary)',
                                    background: overallState === 'running' ? 'color-mix(in srgb, var(--warning) 15%, transparent)' : overallState === 'done' ? 'color-mix(in srgb, var(--success) 15%, transparent)' : 'color-mix(in srgb, var(--text-secondary) 15%, transparent)',
                                }}
                            >
                                {overallState === 'idle' ? 'Ready' : overallState === 'running' ? 'Running...' : 'Completed'}
                            </div>
                        </div>

                        {/* Actions */}
                        <div>
                            {overallState === 'idle' ? (
                                <button
                                    onClick={handleRun}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg transition-all duration-200 cursor-pointer hover:opacity-90 w-full sm:w-auto justify-center"
                                    style={{ background: 'var(--accent)' }}
                                >
                                    <Play className="w-4 h-4" /> Run workflow
                                </button>
                            ) : (
                                <button
                                    onClick={handleReset}
                                    disabled={overallState === 'running'}
                                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 w-full sm:w-auto justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{ color: 'var(--text-secondary)', background: 'transparent', border: '1px solid var(--border)' }}
                                >
                                    <RotateCcw className={`w-4 h-4 ${overallState === 'running' ? 'animate-spin' : ''}`} />
                                    Run again
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Workflow Canvas */}
                    <div className="p-6 sm:p-12" style={{ background: 'var(--bg-primary)' }}>
                        <div className="max-w-2xl mx-auto flex flex-col relative" aria-live="polite">

                            {/* Connecting line behind all nodes */}
                            <div className="absolute left-[27px] sm:left-[31px] top-6 bottom-6 w-0.5" style={{ background: 'var(--border)' }} aria-hidden="true" />

                            {/* Active progress line connecting nodes */}
                            <div
                                className="absolute left-[27px] sm:left-[31px] top-6 w-0.5 transition-all duration-700 ease-in-out"
                                style={{
                                    background: 'var(--accent)',
                                    height: overallState === 'idle' ? '0%' : overallState === 'done' ? '100%' : '50%'
                                }}
                                aria-hidden="true"
                            />

                            {stepsData.map((step) => {
                                const state = nodeStates[step.id];
                                const isActive = state === 'active';
                                const isComplete = state === 'complete';
                                const isPending = state === 'pending' || state === 'idle';

                                return (
                                    <div key={step.id} className="relative z-10 flex gap-4 sm:gap-6 mb-8 last:mb-0 group">
                                        <div className="flex-col shrink-0 flex items-center">
                                            <div
                                                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 ${isActive ? 'scale-110 shadow-lg' : ''
                                                    }`}
                                                style={{
                                                    background: 'var(--bg-card)',
                                                    borderColor: isActive ? 'var(--accent)' : isComplete ? 'var(--success)' : 'var(--border)',
                                                    color: isActive ? 'var(--accent)' : isComplete ? 'var(--success)' : 'var(--text-secondary)'
                                                }}
                                            >
                                                {isActive ? (
                                                    <Loader2 className="w-6 h-6 animate-spin" />
                                                ) : isComplete ? (
                                                    <CheckCircle2 className="w-6 h-6" />
                                                ) : (
                                                    step.icon
                                                )}
                                            </div>
                                        </div>

                                        <div
                                            className="flex-1 p-4 sm:p-5 rounded-2xl border transition-all duration-300"
                                            style={{
                                                background: 'var(--bg-card)',
                                                borderColor: isActive ? 'var(--accent)' : isComplete ? 'var(--success)' : 'var(--border)',
                                                opacity: isPending && overallState !== 'idle' ? 0.5 : 1
                                            }}
                                        >
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h4
                                                        className="text-sm sm:text-base font-semibold mb-1 transition-colors"
                                                        style={{ color: isActive || isComplete ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                                                    >
                                                        {step.title}
                                                    </h4>
                                                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                                                        {step.desc}
                                                    </p>
                                                </div>

                                                <div className="shrink-0 text-right min-w-[60px]">
                                                    {isActive && (
                                                        <span className="text-xs font-mono font-medium animate-pulse" style={{ color: 'var(--accent)' }}>
                                                            Processing
                                                        </span>
                                                    )}
                                                    {isComplete && (
                                                        <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                                                            {step.durationMs}ms
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
