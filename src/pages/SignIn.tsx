import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Sun, Moon, Mail, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

export default function SignIn() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
            {/* Background Gradients */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(79,99,232,0.1) 0%, transparent 80%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(139,92,246,0.1) 0%, transparent 60%)',
                }}
            />

            {/* Header */}
            <header className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 group cursor-pointer border-0 bg-transparent"
                >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105" style={{ background: 'var(--accent)' }}>
                        <Zap className="w-4 h-4 text-white" fill="white" />
                    </div>
                    <span className="font-semibold text-lg tracking-tight transition-opacity group-hover:opacity-80" style={{ color: 'var(--text-primary)' }}>
                        FlowForge
                    </span>
                </button>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="hidden sm:flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer border-0 bg-transparent hover:opacity-80"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </button>

                    <button
                        onClick={toggleTheme}
                        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        className="p-2 rounded-lg transition-all duration-200 cursor-pointer border"
                        style={{ color: 'var(--text-secondary)', background: 'var(--accent-dim)', borderColor: 'var(--border)' }}
                    >
                        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col justify-center items-center p-4 sm:p-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md w-full rounded-2xl shadow-2xl p-6 sm:p-10"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-semibold tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
                            Welcome back
                        </h1>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            Sign in to FlowForge to manage your workflows.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button
                            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 cursor-pointer font-medium text-sm group"
                            style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-secondary)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                        >
                            <svg
                                className="w-5 h-5 flex-shrink-0"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                            Continue with GitHub
                        </button>
                        <button
                            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 cursor-pointer font-medium text-sm group"
                            style={{ background: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--text-secondary)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                        >
                            {/* Simple Google 'G' using SVG since lucide doesn't have brand icons outside of github/gitlab/etc */}
                            <svg
                                className="w-5 h-5 flex-shrink-0"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </button>

                        <div className="relative my-4">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t" style={{ borderColor: 'var(--border)' }}></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="px-2" style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)' }}>Or</span>
                            </div>
                        </div>

                        <button
                            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 cursor-pointer font-medium text-sm group hover:opacity-90 leading-none"
                            style={{ background: 'var(--text-primary)', color: 'var(--bg-primary)', borderColor: 'transparent' }}
                        >
                            <Mail className="w-5 h-5 flex-shrink-0" />
                            Continue with Email
                        </button>
                    </div>

                    <div className="mt-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                        By clicking continue, you agree to our{' '}
                        <a href="#" className="underline hover:opacity-80 transition-opacity">Terms of Service</a> and{' '}
                        <a href="#" className="underline hover:opacity-80 transition-opacity">Privacy Policy</a>.
                    </div>
                </motion.div>
            </main>
        </div>
    );
}
