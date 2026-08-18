import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
    theme: 'dark',
    toggleTheme: () => { },
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    // Initialise from localStorage, falling back to 'dark'
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            return (localStorage.getItem('ff-theme') as Theme) ?? 'dark';
        } catch {
            return 'dark';
        }
    });

    // Apply / remove the 'light' class on <html>
    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'light') {
            root.classList.add('light');
        } else {
            root.classList.remove('light');
        }
        try {
            localStorage.setItem('ff-theme', theme);
        } catch {
            /* silently ignore if storage is unavailable */
        }
    }, [theme]);

    const toggleTheme = () =>
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Convenience hook used by Navbar (and any component that needs to read the theme)
export function useTheme() {
    return useContext(ThemeContext);
}
