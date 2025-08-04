import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';
import { Theme } from '../types';

interface HeaderProps {
    theme: Theme;
    onThemeChange: (theme: Theme) => void;
}

const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
        <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
);

const Header: React.FC<HeaderProps> = ({ theme, onThemeChange }) => {
    return (
        <header className="bg-brand-secondary border-b border-brand-border p-4 shadow-md sticky top-0 z-20">
            <div className="container mx-auto flex items-center justify-between">
                <div className="flex items-center">
                    <TrendingUpIcon className="h-8 w-8 text-brand-accent" />
                    <h1 className="ml-3 text-2xl font-bold text-brand-text tracking-tight">
                        IntelliVest
                    </h1>
                </div>
                <ThemeSwitcher theme={theme} onThemeChange={onThemeChange} />
            </div>
        </header>
    );
};

export default Header;