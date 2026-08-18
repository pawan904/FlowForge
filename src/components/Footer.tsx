import React from 'react';
import { Zap } from 'lucide-react';

const footerColumns = [
    { heading: 'Product', items: ['Features', 'Workflow Builder', 'Monitoring', 'Integrations'] },
    { heading: 'Resources', items: ['Documentation', 'Guides', 'Changelog'] },
    { heading: 'Company', items: ['About', 'Contact', 'Careers'] },
    { heading: 'Legal', items: ['Privacy', 'Terms'] },
];

export default function Footer() {
    return (
        <footer style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border)' }} role="contentinfo">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10 sm:mb-12">
                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1 flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--accent)' }}>
                                <Zap className="w-3.5 h-3.5 text-white" fill="white" />
                            </div>
                            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>FlowForge</span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-[220px]" style={{ color: 'var(--text-secondary)' }}>
                            Turn complex workflows into simple, automated systems.
                        </p>
                    </div>

                    {/* Links */}
                    {footerColumns.map((col) => (
                        <nav key={col.heading} aria-label={`${col.heading} links`} className="col-span-1">
                            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--text-secondary)' }}>
                                {col.heading}
                            </p>
                            <ul className="flex flex-col gap-2.5">
                                {col.items.map((item) => (
                                    <li key={item}>
                                        <a href="#" className="text-sm hover:opacity-80 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border)' }}>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        © {new Date().getFullYear()} FlowForge. All rights reserved.
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        Built with React, Vite &amp; TypeScript
                    </p>
                </div>
            </div>
        </footer>
    );
}
