import React from 'react';
import { Theme } from '../types';

interface ThemeSwitcherProps {
    theme: Theme;
    onThemeChange: (theme: Theme) => void;
}

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.121-3.536a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zM5.05 14.464l.707-.707a1 1 0 10-1.414-1.414l-.707.707a1 1 0 001.414 1.414zM2 10a1 1 0 011-1h2a1 1 0 110 2H3a1 1 0 01-1-1zm14.95.464a1 1 0 00-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM14.464 5.05a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5.536 3.536a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
    </svg>
);

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1.158A3.001 3.001 0 018.842 7.5a1 1 0 01-1.998.08L6.5 4.582V3a1 1 0 01-1-1zm9 0a1 1 0 011 1v.082l-1.002 3.006a1 1 0 11-1.998-.08L11.5 4.158V3a1 1 0 011-1zM8.293 9.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707zM11 10a1 1 0 10-2 0v.5a1 1 0 102 0v-.5zM5.293 12.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707zM10 13a1 1 0 10-2 0v.5a1 1 0 102 0v-.5zm-2.707 2.293a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707zM14 10a1 1 0 10-2 0v.5a1 1 0 102 0v-.5zm-2.707 2.293a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414l-.707-.707zM10 16a1 1 0 10-2 0v.5a1 1 0 102 0v-.5z" clipRule="evenodd" />
    </svg>
);


const THEMES: Theme[] = ['dark', 'light', 'neon-sunset'];
const THEME_ICONS: { [key in Theme]: React.ReactNode } = {
    dark: <MoonIcon className="h-5 w-5" />,
    light: <SunIcon className="h-5 w-5" />,
    'neon-sunset': <SparklesIcon className="h-5 w-5" />,
};
const THEME_NAMES: { [key in Theme]: string } = {
    dark: 'Tema Oscuro',
    light: 'Tema Claro',
    'neon-sunset': 'Tema Neón',
};


const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ theme, onThemeChange }) => {

    const handleToggleTheme = () => {
        const currentIndex = THEMES.indexOf(theme);
        const nextIndex = (currentIndex + 1) % THEMES.length;
        onThemeChange(THEMES[nextIndex]);
    };

    return (
        <button
            onClick={handleToggleTheme}
            className="p-2 rounded-full bg-brand-primary text-brand-subtle hover:text-brand-accent hover:bg-brand-border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-secondary focus:ring-brand-accent"
            title={THEME_NAMES[theme]}
        >
            {THEME_ICONS[theme]}
        </button>
    );
};

export default ThemeSwitcher;