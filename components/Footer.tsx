import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { FACEBOOK_URL } from '../constants';

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/>
    </svg>
)

export const Footer: React.FC = () => {
    const { t, theme } = useAppContext();
    const quickLinks = [
        { href: '#home', label: t('nav_home') },
        { href: '#menu', label: t('nav_menu') },
        { href: '#reviews', label: t('nav_reviews') },
        { href: '#reservation', label: t('nav_reservation') },
        { href: '#contact', label: t('nav_contact') },
    ];

    const footerBg = {
        light: 'bg-slate-100',
        dark: 'bg-secondary-dark',
        black: 'bg-secondary-black',
    }[theme];

    return (
        <footer className={`${footerBg} text-text-dark-secondary dark:text-slate-light pt-12 pb-8`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Logo & Name */}
                    <div className="flex flex-col items-center md:items-start">
                        <a href="#home" className="text-3xl font-bold text-gold font-serif">
                            Leniwa Baba
                        </a>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{t('slogan')}</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-text-dark-primary dark:text-light-cream mb-4 uppercase tracking-wider">{t('quick_links')}</h3>
                        <ul className="space-y-2">
                            {quickLinks.map(link => (
                                <li key={link.href}>
                                    <a href={link.href} className="hover:text-gold transition-colors duration-300">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                         <h3 className="text-lg font-semibold text-text-dark-primary dark:text-light-cream mb-4 uppercase tracking-wider">Social Media</h3>
                         <div className="flex justify-center md:justify-start">
                             <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="text-text-dark-secondary dark:text-slate-light hover:text-gold transition-colors duration-300">
                                 <FacebookIcon />
                                 <span className="sr-only">Facebook</span>
                             </a>
                         </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-slate-300 dark:border-slate-dark pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>{t('copyright')}</p>
                </div>
            </div>
        </footer>
    );
}