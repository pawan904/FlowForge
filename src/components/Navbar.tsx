import React, { useState, useEffect } from 'react';
import { Menu, X, Zap, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
    { label: 'Product', href: '#features' },
    { label: 'Solutions', href: '#use-cases' },
    { label: 'Resources', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setMobileOpen(false);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        setTimeout(() => {
            if (location.pathname === '/' || location.pathname === '') {
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
            } else {
                navigate(`/${href}`);
            }
        }, 50);
    };

    return (
        <>
            <header
                role="banner"
                style={{
                    background: isScrolled ? 'var(--navbar-bg)' : 'transparent',
                    borderBottomColor: isScrolled ? 'var(--border)' : 'transparent',
                }}
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b"
            >
                <nav
                    aria-label="Main navigation"
                    className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
                >
                    {/* Logo */}
                    <button onClick={() => navigate('/')} className="flex items-center gap-2 shrink-0 border-0 bg-transparent cursor-pointer" aria-label="FlowForge — home">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--accent)' }}>
                            <Zap className="w-4 h-4 text-white" fill="white" />
                        </div>
                        <span className="font-semibold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
                            FlowForge
                        </span>
                    </button>

                    {/* Desktop nav — md+ */}
                    <ul className="hidden md:flex items-center gap-1" role="list">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <button
                                    onClick={() => handleNavClick(link.href)}
                                    className="px-3 py-2 text-sm rounded-md transition-colors duration-200 cursor-pointer hover:opacity-80 border-0 bg-transparent"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTAs + theme toggle */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Theme toggle */}
                        <button
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="p-2 rounded-lg transition-all duration-200 cursor-pointer border"
                            style={{ color: 'var(--text-secondary)', background: 'var(--accent-dim)', borderColor: 'var(--border)' }}
                        >
                            {theme === 'dark'
                                ? <Sun className="w-4 h-4" />
                                : <Moon className="w-4 h-4" />}
                        </button>

                        <button
                            onClick={() => navigate('/signin')}
                            className="px-4 py-2 text-sm transition-colors duration-200 cursor-pointer hover:opacity-80 border-0 bg-transparent w-auto"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Sign in
                        </button>
                        <button
                            onClick={() => {
                                if (location.pathname === '/' || location.pathname === '') {
                                    handleNavClick('#hero');
                                } else {
                                    navigate('/');
                                }
                            }}
                            className="px-4 py-2 text-sm font-medium text-white rounded-lg transition-all duration-200 cursor-pointer hover:opacity-90 border-0"
                            style={{ background: 'var(--accent)' }}
                        >
                            Start Building Free
                        </button>
                    </div>

                    {/* Mobile: theme toggle + hamburger */}
                    <div className="md:hidden flex items-center gap-2">
                        <button
                            onClick={toggleTheme}
                            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                            className="p-2 rounded-lg transition-all duration-200 cursor-pointer border"
                            style={{ color: 'var(--text-secondary)', background: 'var(--accent-dim)', borderColor: 'var(--border)' }}
                        >
                            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                        <button
                            className="p-2 rounded-md transition-colors cursor-pointer border-0 bg-transparent"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-menu"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        id="mobile-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Navigation menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="fixed inset-x-0 top-16 z-40 border-b shadow-2xl md:hidden"
                        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                    >
                        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.label}
                                    onClick={() => handleNavClick(link.href)}
                                    className="w-full text-left px-4 py-3 text-base rounded-lg transition-colors cursor-pointer border-0 bg-transparent"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {link.label}
                                </button>
                            ))}
                            <div className="mt-4 pt-4 flex flex-col gap-3" style={{ borderTop: '1px solid var(--border)' }}>
                                <button
                                    onClick={() => {
                                        setMobileOpen(false);
                                        navigate('/signin');
                                    }}
                                    className="w-full text-left px-4 py-3 text-base rounded-lg transition-colors cursor-pointer border-0 bg-transparent hover:opacity-80"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    Sign in
                                </button>
                                <button
                                    onClick={() => {
                                        if (location.pathname === '/' || location.pathname === '') {
                                            handleNavClick('#hero');
                                        } else {
                                            setMobileOpen(false);
                                            navigate('/');
                                        }
                                    }}
                                    className="w-full px-4 py-3 text-base font-medium text-white rounded-lg transition-all duration-200 cursor-pointer border-0"
                                    style={{ background: 'var(--accent)' }}
                                >
                                    Start Building Free
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
