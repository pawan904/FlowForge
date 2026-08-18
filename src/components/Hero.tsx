import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, GitBranch, Cpu, Bell, Database, Zap } from 'lucide-react';

interface WorkflowNode {
    id: string;
    label: string;
    sublabel: string;
    icon: React.ReactNode;
    color: string;
}

const nodes: WorkflowNode[] = [
    { id: 'trigger', label: 'Trigger', sublabel: 'New signup event', icon: <Zap className="w-4 h-4" />, color: '#4F63E8' },
    { id: 'ai', label: 'AI Processing', sublabel: 'Classify & enrich data', icon: <Cpu className="w-4 h-4" />, color: '#8B5CF6' },
    { id: 'db', label: 'Enrich Data', sublabel: 'Fetch company context', icon: <Database className="w-4 h-4" />, color: '#0EA5E9' },
    { id: 'decision', label: 'Decision Gate', sublabel: 'Evaluate lead score', icon: <GitBranch className="w-4 h-4" />, color: '#F59E0B' },
];

const branches = [
    { id: 'notify', label: 'Sales Alert', sublabel: 'High-value lead', icon: <Bell className="w-3 h-3" />, color: '#22C55E' },
    { id: 'nurture', label: 'Nurture Flow', sublabel: 'Standard drip', icon: <ArrowRight className="w-3 h-3" />, color: '#64748B' },
];

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};

const nodeVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function WorkflowNodeCard({ node, i }: { node: WorkflowNode; i: number }) {
    return (
        <motion.div
            variants={nodeVariants}
            className="relative flex items-center gap-3 w-full px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl"
            style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                boxShadow: `0 0 0 1px ${node.color}18`,
            }}
        >
            <motion.span
                className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-2 h-2 rounded-full"
                style={{ background: node.color }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.5 }}
            />
            <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${node.color}18`, color: node.color }}
                aria-hidden="true"
            >
                {node.icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{node.label}</p>
                <p className="text-[10px] sm:text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{node.sublabel}</p>
            </div>
        </motion.div>
    );
}

function ConnectorLine() {
    return (
        <motion.div
            variants={nodeVariants}
            className="w-px h-4 mx-auto"
            style={{ background: 'linear-gradient(to bottom, var(--border), rgba(79,99,232,0.3))', transformOrigin: 'top' }}
        />
    );
}

function WorkflowPreview() {
    return (
        <div
            role="img"
            aria-label="FlowForge workflow builder preview showing connected automation nodes"
            className="w-full max-w-[300px] sm:max-w-[320px] mx-auto"
        >
            {/* Window chrome */}
            <div
                className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-t-2xl"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderBottom: 'none' }}
            >
                <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                </div>
                <span className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>Customer Onboarding Flow</span>
                <span
                    className="ml-auto shrink-0 px-2 py-0.5 rounded text-xs border"
                    style={{ background: 'rgba(79,99,232,0.12)', color: '#6B7FFF', borderColor: 'rgba(79,99,232,0.3)' }}
                >
                    Live
                </span>
            </div>

            {/* Canvas */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="px-4 sm:px-6 py-4 sm:py-6 rounded-b-2xl flex flex-col items-center"
                style={{
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                }}
            >
                {nodes.map((node, i) => (
                    <React.Fragment key={node.id}>
                        <WorkflowNodeCard node={node} i={i} />
                        {i < nodes.length - 1 && <ConnectorLine />}
                    </React.Fragment>
                ))}

                {/* Branches */}
                <motion.div variants={nodeVariants} className="w-full mt-0">
                    <ConnectorLine />
                    <div className="flex justify-between gap-2">
                        {branches.map((branch) => (
                            <div
                                key={branch.id}
                                className="flex-1 flex items-center gap-2 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl min-w-0"
                                style={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border)',
                                    boxShadow: `0 0 0 1px ${branch.color}18`,
                                }}
                            >
                                <div
                                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center shrink-0"
                                    style={{ background: `${branch.color}18`, color: branch.color }}
                                    aria-hidden="true"
                                >
                                    {branch.icon}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] sm:text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>{branch.label}</p>
                                    <p className="text-[9px] sm:text-[10px] truncate" style={{ color: 'var(--text-secondary)' }}>{branch.sublabel}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    variants={nodeVariants}
                    className="mt-3 sm:mt-4 w-full flex items-center justify-between px-2.5 sm:px-3 py-2 rounded-lg"
                    style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
                >
                    <div className="flex items-center gap-1.5">
                        <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
                        <span className="text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>4 steps active</span>
                    </div>
                    <div className="flex gap-2 sm:gap-3">
                        <span className="text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
                            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>100%</span> uptime
                        </span>
                        <span className="text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>
                            avg <span className="font-medium" style={{ color: 'var(--text-primary)' }}>1.2s</span>
                        </span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

export default function Hero() {
    return (
        <section
            id="hero"
            aria-labelledby="hero-heading"
            className="relative flex items-center pt-16 overflow-hidden min-h-screen"
            style={{ background: 'var(--bg-primary)' }}
        >
            {/* Subtle background */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse 80% 50% at 20% 40%, rgba(79,99,232,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 60%, rgba(139,92,246,0.06) 0%, transparent 60%)' }}
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
                <div className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
                    {/* Left */}
                    <div className="flex flex-col gap-5 sm:gap-6">
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                            <span
                                className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-widest rounded-full uppercase border"
                                style={{ color: '#6B7FFF', background: 'rgba(79,99,232,0.1)', borderColor: 'rgba(79,99,232,0.25)' }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4F63E8] animate-pulse" aria-hidden="true" />
                                Workflow Automation, Reimagined
                            </span>
                        </motion.div>

                        <motion.h1
                            id="hero-heading"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.2 }}
                            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-[1.1] tracking-tight gradient-text"
                        >
                            Turn complex workflows into simple, automated systems.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-base sm:text-lg leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            FlowForge helps teams design, automate, and monitor repetitive work from one visual workspace — so your processes keep moving without constant manual effort.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col xs:flex-row items-start xs:items-center gap-3"
                        >
                            <button
                                className="group flex items-center justify-center gap-2 w-full xs:w-auto px-6 py-3 text-white font-medium rounded-xl transition-all duration-200 text-sm sm:text-base cursor-pointer hover:opacity-90"
                                style={{ background: 'var(--accent)' }}
                                aria-label="Start building with FlowForge for free"
                            >
                                Start Building Free
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                            <button
                                onClick={() => document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                                className="group flex items-center justify-center gap-2 w-full xs:w-auto px-6 py-3 font-medium rounded-xl transition-all duration-200 text-sm sm:text-base cursor-pointer"
                                style={{ color: 'var(--text-secondary)', background: 'transparent', border: '1px solid var(--border)' }}
                                aria-label="See how FlowForge works"
                            >
                                <Play className="w-4 h-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                                See How It Works
                            </button>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.55 }}
                            className="text-sm"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            No credit card required
                        </motion.p>
                    </div>

                    {/* Right */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.35 }}
                        className="flex justify-center md:justify-end"
                    >
                        <WorkflowPreview />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
