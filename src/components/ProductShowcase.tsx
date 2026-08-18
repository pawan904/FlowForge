import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
    LayoutDashboard, Workflow, Play, FileText, Plug, Settings,
    CheckCircle, Clock, AlertCircle, BarChart2, Activity,
} from 'lucide-react';

const sidebarItems = [
    { icon: <LayoutDashboard className="w-4 h-4" />, label: 'Overview', active: true },
    { icon: <Workflow className="w-4 h-4" />, label: 'Workflows' },
    { icon: <Play className="w-4 h-4" />, label: 'Runs' },
    { icon: <FileText className="w-4 h-4" />, label: 'Templates' },
    { icon: <Plug className="w-4 h-4" />, label: 'Integrations' },
    { icon: <Settings className="w-4 h-4" />, label: 'Settings' },
];

const workflowRows = [
    { name: 'Customer Onboarding', runs: 142, lastRun: '2m ago', badge: 'Active', badgeColor: 'var(--success)' },
    { name: 'Lead Routing', runs: 89, lastRun: '5m ago', badge: 'Active', badgeColor: 'var(--success)' },
    { name: 'Invoice Processing', runs: 33, lastRun: '1h ago', badge: 'Paused', badgeColor: 'var(--warning)' },
    { name: 'Data Sync — CRM', runs: 8, lastRun: '3h ago', badge: 'Error', badgeColor: 'var(--danger)' },
];

const recentRuns = [
    { wf: 'Customer Onboarding', time: '13:42', duration: '1.1s', icon: <CheckCircle className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" /> },
    { wf: 'Lead Routing', time: '13:39', duration: '0.8s', icon: <CheckCircle className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" /> },
    { wf: 'Customer Onboarding', time: '13:36', duration: '1.3s', icon: <CheckCircle className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} aria-hidden="true" /> },
    { wf: 'Data Sync — CRM', time: '10:12', duration: '—', icon: <AlertCircle className="w-3.5 h-3.5" style={{ color: 'var(--danger)' }} aria-hidden="true" /> },
];

const barHeights = [30, 55, 45, 70, 60, 80, 65, 90, 75, 100, 85, 95];

export default function ProductShowcase() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section
            id="showcase"
            aria-labelledby="showcase-heading"
            className="py-24 lg:py-32 overflow-hidden"
            style={{ background: 'var(--bg-secondary)' }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10 sm:mb-12"
                >
                    <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                        Product Preview
                    </p>
                    <h2
                        id="showcase-heading"
                        className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        See the system behind the workflow.
                    </h2>
                    <p className="mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        Example workspace — illustrative interface, not real usage data.
                    </p>
                </motion.div>

                {/* Dashboard chrome */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.65, delay: 0.2 }}
                    className="rounded-2xl overflow-hidden"
                    style={{ border: '1px solid var(--border)', boxShadow: 'var(--shadow-lg)' }}
                    role="img"
                    aria-label="FlowForge example dashboard interface preview"
                >
                    {/* Window titlebar */}
                    <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border)' }}>
                        <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" aria-hidden="true" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                        </div>
                        <span className="text-xs ml-2 truncate" style={{ color: 'var(--text-secondary)' }}>flowforge.app / dashboard</span>
                    </div>

                    {/* App layout */}
                    <div className="flex overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
                        {/* Sidebar */}
                        <aside className="hidden sm:flex flex-col w-44 md:w-52 shrink-0 py-4" style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)' }} aria-label="Dashboard sidebar">
                            <div className="flex items-center gap-2 px-4 mb-5">
                                <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0" style={{ background: 'var(--accent)' }}>
                                    <Activity className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>FlowForge</span>
                            </div>
                            <nav aria-label="Dashboard navigation">
                                <ul>
                                    {sidebarItems.map((item) => (
                                        <li key={item.label}>
                                            <div
                                                className="flex items-center gap-3 px-4 py-2 text-sm cursor-default select-none transition-colors"
                                                style={{
                                                    color: item.active ? 'var(--text-primary)' : 'var(--text-secondary)',
                                                    background: item.active ? 'var(--accent-dim)' : 'transparent',
                                                    borderRight: item.active ? '2px solid var(--accent)' : '2px solid transparent'
                                                }}
                                                aria-current={item.active ? 'page' : undefined}
                                            >
                                                <span aria-hidden="true">{item.icon}</span>
                                                <span className="truncate">{item.label}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </aside>

                        {/* Main content */}
                        <main className="flex-1 min-w-0 overflow-x-auto">
                            <div className="min-w-[340px] sm:min-w-0 p-4 sm:p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-primary)' }}>Workflow Overview</h3>
                                    <span className="text-xs px-2 py-1 flex items-center gap-1.5 shrink-0 rounded-md" style={{ color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                                        <Clock className="w-3 h-3" aria-hidden="true" />
                                        Today, live
                                    </span>
                                </div>

                                {/* Stat row */}
                                <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
                                    {[
                                        { label: 'Total Runs', value: '272', icon: <Play className="w-4 h-4" style={{ color: 'var(--accent)' }} /> },
                                        { label: 'Active', value: '2', icon: <CheckCircle className="w-4 h-4" style={{ color: 'var(--success)' }} /> },
                                        { label: 'Avg Duration', value: '1.1s', icon: <BarChart2 className="w-4 h-4" style={{ color: '#8B5CF6' }} /> },
                                    ].map((stat) => (
                                        <div key={stat.label} className="rounded-xl p-3" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-[10px] sm:text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{stat.label}</span>
                                                <span aria-hidden="true">{stat.icon}</span>
                                            </div>
                                            <p className="text-lg sm:text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Workflows + Runs */}
                                <div className="flex flex-col md:flex-row gap-3">
                                    <div className="flex-1 rounded-xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                                        <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                                            <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Workflows</span>
                                            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>4 total</span>
                                        </div>
                                        <ul>
                                            {workflowRows.map((wf) => (
                                                <li key={wf.name} className="flex items-center gap-3 px-4 py-2.5" style={{ borderBottom: '1px solid var(--border)' }}>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>{wf.name}</p>
                                                        <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{wf.runs} runs · {wf.lastRun}</p>
                                                    </div>
                                                    <span
                                                        className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full"
                                                        style={{ color: wf.badgeColor, background: `color-mix(in srgb, ${wf.badgeColor} 15%, transparent)` }}
                                                    >
                                                        {wf.badge}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="md:w-48 xl:w-56 rounded-xl overflow-hidden shrink-0 flex flex-col" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                                        <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
                                            <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Runs</span>
                                        </div>
                                        <ul className="flex-1">
                                            {recentRuns.map((run, i) => (
                                                <li key={i} className="flex items-center gap-2 px-4 py-2.5" style={{ borderBottom: '1px solid var(--border)' }}>
                                                    {run.icon}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-[10px] truncate" style={{ color: 'var(--text-primary)' }}>{run.wf}</p>
                                                        <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{run.time} · {run.duration}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Chart */}
                                        <div className="px-4 pt-3 pb-3" style={{ borderTop: '1px solid var(--border)' }}>
                                            <p className="text-[10px] mb-2" style={{ color: 'var(--text-secondary)' }}>Run volume</p>
                                            <div className="flex items-end gap-0.5 h-8">
                                                {barHeights.map((h, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex-1 rounded-sm"
                                                        style={{ height: `${h}%`, background: i === barHeights.length - 1 ? 'var(--accent)' : 'var(--border)' }}
                                                        aria-hidden="true"
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
