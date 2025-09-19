import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { RESTAURANT_PHONE, FACEBOOK_URL, EMPLOYEES, GOOGLE_REVIEWS_URL } from '../constants';
import { AnimatedSection } from '../components/AnimatedSection';
import { Employee } from '../constants';
import { FolkArtCorner, FolkArtFlourish } from '../components/icons/FolkArtIcons';
import { StarRating } from '../components/StarRating';
import { GoogleIcon, FacebookIcon } from '../components/icons/SocialIcons';

interface PageProps {
  id: string;
}

const Typewriter: React.FC<{ text: string }> = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('');
    useEffect(() => {
        let i = 0;
        const intervalId = setInterval(() => {
            if (i < text.length) {
                setDisplayedText(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(intervalId);
            }
        }, 100);
        return () => clearInterval(intervalId);
    }, [text]);
    return <span className="border-r-2 border-gold animate-pulse">{displayedText}</span>;
}

const EmployeeCard: React.FC<{ employee: Employee }> = ({ employee }) => {
    const { t, theme } = useAppContext();
    const [isFlipped, setIsFlipped] = useState(false);
    
    const cardBg = {
        light: 'bg-secondary-light',
        dark: 'bg-secondary-dark',
        black: 'bg-secondary-black',
    }[theme];

    return (
        <div
            className="group w-64 h-80 [perspective:1000px]"
            onClick={() => setIsFlipped(!isFlipped)}
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <div
                className={`relative w-full h-full text-center transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
            >
                {/* Front */}
                <div className={`absolute w-full h-full ${cardBg} rounded-lg overflow-hidden border border-gold/20 [backface-visibility:hidden] flex flex-col items-center justify-center p-4 shadow-lg backdrop-blur-sm`}>
                    <img loading="lazy" src={`https://picsum.photos/seed/${employee.imageId}/200/200`} alt={employee.name} className="w-32 h-32 rounded-full object-cover border-4 border-gold/50"/>
                    <h3 className="mt-4 text-2xl font-serif text-gold">{employee.name}</h3>
                    <p className="text-text-dark-primary dark:text-light-cream">{t(employee.roleKey)}</p>
                </div>

                {/* Back */}
                <div className={`absolute w-full h-full ${cardBg} rounded-lg overflow-hidden border border-gold/20 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col items-center justify-center p-6 shadow-lg backdrop-blur-sm`}>
                    <p className="text-text-dark-secondary dark:text-slate-light italic">"{t(employee.bioKey)}"</p>
                </div>
            </div>
        </div>
    );
};

export const HomePage: React.FC<PageProps> = ({ id }) => {
    const { t, theme } = useAppContext();
    const [currentEmployee, setCurrentEmployee] = useState(0);
    const [currentInfoCard, setCurrentInfoCard] = useState(0);
    const address = "Fahrenheitstraat 22, 2561 EC Den Haag";

    useEffect(() => {
        const employeeInterval = setInterval(() => {
            setCurrentEmployee(prev => (prev + 1) % EMPLOYEES.length);
        }, 5000);
        
        const infoCardInterval = setInterval(() => {
            setCurrentInfoCard(prev => (prev + 1) % 3);
        }, 7000);

        return () => {
            clearInterval(employeeInterval);
            clearInterval(infoCardInterval);
        };
    }, []);
    
    const heroOverlayBg = {
        light: 'bg-primary-light/30',
        dark: 'bg-primary-dark/70',
        black: 'bg-primary-black/80',
    }[theme];

    const aboutUsBg = {
        light: 'bg-secondary-light/80',
        dark: 'bg-secondary-dark/30',
        black: 'bg-secondary-black/30'
    }[theme];

    const ctaBg = {
        light: 'bg-slate-100',
        dark: 'bg-secondary-dark',
        black: 'bg-secondary-black',
    }[theme];
    
    const cardBaseBg = {
        light: 'bg-white',
        dark: 'bg-secondary-dark',
        black: 'bg-secondary-black'
    };

    const infoCards = [
        {
            id: 'map',
            borderColor: 'border-gold',
            content: (
                <>
                    <div className="h-1/2 w-full rounded-b-lg overflow-hidden">
                        <iframe
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                    <div className="flex-grow flex flex-col justify-center p-4">
                      <h3 className="text-xl font-bold text-text-dark-primary dark:text-light-cream">Zobacz nas na mapie</h3>
                      <p className="text-text-dark-secondary dark:text-slate-light mt-1">{t('restaurant_name')}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{address}</p>
                    </div>
                </>
            )
        },
        {
            id: 'google',
            borderColor: 'border-gold',
            content: (
                <div className="flex flex-col justify-around items-center h-full p-6">
                    <GoogleIcon />
                    <h3 className="text-xl font-bold text-text-dark-primary dark:text-light-cream">{t('restaurant_name')}</h3>
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-xl font-bold text-text-dark-primary dark:text-light-cream">4.3</span>
                        <StarRating rating={4.3} />
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t('based_on_reviews')}</p>
                    <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 w-full bg-gold text-primary-dark font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300">
                        Przeczytaj wszystkie opinie
                    </a>
                </div>
            )
        },
        {
            id: 'facebook',
            borderColor: 'border-blue-600',
            content: (
                 <div className="flex flex-col justify-around items-center h-full p-6">
                    <FacebookIcon className="w-16 h-16" />
                    <h3 className="text-xl font-bold text-text-dark-primary dark:text-light-cream">{t('restaurant_name')}</h3>
                    <h4 className="text-2xl font-semibold text-text-dark-primary dark:text-light-cream">Facebook</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Odwiedź nasz profil i bądź na bieżąco!</p>
                    <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-4 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors duration-300">
                        Odwiedź profil
                    </a>
                </div>
            )
        }
    ];

    return (
        <div id={id} className="space-y-24 md:space-y-32 pb-24">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center text-center -mt-20 overflow-hidden">
                <div className="absolute inset-0 parallax-bg" style={{ backgroundImage: "url('/images/menu/okładka strony.jpg')" }}>
                    <div className={`absolute inset-0 ${heroOverlayBg}`}></div>
                </div>
                 <FolkArtCorner className="absolute -bottom-10 -left-10 text-gold/10 w-48 h-48 opacity-50" />
                 <FolkArtCorner className="absolute -bottom-10 -right-10 text-gold/10 w-48 h-48 opacity-50 transform rotate-90" />
                <div className="relative z-10 px-4">
                    <h1 className="text-5xl md:text-7xl font-bold text-gold font-serif mb-4 drop-shadow-lg [text-shadow:_2px_2px_4px_rgb(0_0_0_/_50%)]">
                        {t('restaurant_name')}
                    </h1>
                    <p className="text-xl md:text-2xl text-white dark:text-light-cream mt-4 h-8 [text-shadow:__1px_1px_2px_rgb(0_0_0_/_70%)]">
                        <Typewriter text={t('slogan')} />
                    </p>
                    <a
                        href="#reservation"
                        className="mt-12 inline-block bg-gold text-primary-dark font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transform active:scale-95 hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                        {t('nav_reservation')}
                    </a>
                </div>
            </section>
            
            {/* About Us */}
            <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative p-2">
                    <FolkArtCorner className="absolute -top-4 -left-4 text-gold/30" />
                    <FolkArtCorner className="absolute -top-4 -right-4 text-gold/30 transform rotate-90" />
                    <FolkArtCorner className="absolute -bottom-4 -left-4 text-gold/30 transform -rotate-90" />
                    <FolkArtCorner className="absolute -bottom-4 -right-4 text-gold/30 transform rotate-180" />
                    <div className={`grid md:grid-cols-2 gap-12 items-center ${aboutUsBg} backdrop-blur-md p-8 rounded-lg shadow-xl`}>
                        <div className="w-full h-80 rounded-lg overflow-hidden shadow-2xl">
                             <img loading="lazy" src="/images/menu/o nas.png" alt="Restauracja Leniwa Baba - O nas" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-gold font-serif mb-4">{t('about_us_title')}</h2>
                            <p className="text-lg text-text-dark-secondary dark:text-slate-light leading-relaxed">{t('about_us_text')}</p>
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Team Section */}
            <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center items-center gap-4 mb-12">
                    <FolkArtFlourish className="text-gold/50 hidden md:block" />
                    <h2 className="text-4xl font-bold text-gold font-serif text-center">{t('team_title')}</h2>
                    <FolkArtFlourish className="text-gold/50 transform scale-x-[-1] hidden md:block" />
                </div>
                <div className="relative h-96 flex items-center justify-center -translate-x-1/12">
                     {EMPLOYEES.map((employee, index) => {
                        const offset = (index - currentEmployee + EMPLOYEES.length) % EMPLOYEES.length;
                        const total = EMPLOYEES.length;
                        const isCenter = offset === 0;
                        const isLeft = offset === total - 1;
                        const isRight = offset === 1;
                        const isFarLeft = offset === total - 2;
                        const isFarRight = offset === 2;

                        let transform = 'scale(0.6) translateZ(-500px)';
                        let opacity = '0';
                        let zIndex = 0;

                        if (isCenter) {
                            transform = 'scale(1) translateZ(0)';
                            opacity = '1';
                            zIndex = 20;
                        } else if (isLeft) {
                            transform = 'scale(0.8) translateX(-50%) translateZ(-200px)';
                            opacity = '0.7';
                            zIndex = 10;
                        } else if (isRight) {
                            transform = 'scale(0.8) translateX(50%) translateZ(-200px)';
                            opacity = '0.7';
                            zIndex = 10;
                        } else if (isFarLeft) {
                            transform = 'scale(0.7) translateX(-90%) translateZ(-400px)';
                             opacity = '0.3';
                        } else if (isFarRight) {
                             transform = 'scale(0.7) translateX(90%) translateZ(-400px)';
                             opacity = '0.3';
                        }
                        
                        return (
                            <div 
                                key={employee.name} 
                                className="absolute transition-all duration-700 ease-in-out"
                                style={{ transform, opacity, zIndex, transformStyle: 'preserve-3d' }}
                            >
                                <EmployeeCard employee={employee} />
                            </div>
                        );
                    })}
                </div>
                <div className="flex justify-center mt-8 space-x-3">
                    {EMPLOYEES.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentEmployee(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentEmployee ? 'bg-gold scale-125' : 'bg-slate-400 dark:bg-slate-500'}`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </AnimatedSection>

            {/* Facebook CTA */}
            <section className={`py-20 ${ctaBg}`}>
              <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-text-dark-primary dark:text-light-cream mb-4">{t('daily_menu_facebook')}</h2>
                  <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-yellow-400 text-primary-dark font-bold py-4 px-10 rounded-full text-xl hover:bg-yellow-300 transform active:scale-95 hover:scale-105 transition-all duration-300 shadow-lg">
                      {t('view_daily_menu_facebook')}
                  </a>
              </AnimatedSection>
            </section>
            
            {/* 3D Info Cards Section */}
            <AnimatedSection className="container mx-auto px-4 sm:px-6 lg:px-8 h-96">
                <div className="relative w-full h-full [perspective:1200px] [transform-style:preserve-3d]">
                    {infoCards.map((card, index) => {
                        const offset = (index - currentInfoCard + 3) % 3;
                        let transform = '';
                        let zIndex = 0;
                        let opacity = 0.7;

                        switch (offset) {
                            case 0: // Center
                                transform = 'rotateY(0deg) translateZ(0) translateX(0)';
                                zIndex = 2;
                                opacity = 1;
                                break;
                            case 1: // Right
                                transform = 'rotateY(-45deg) translateZ(-150px) translateX(60%)';
                                zIndex = 1;
                                break;
                            case 2: // Left
                                transform = 'rotateY(45deg) translateZ(-150px) translateX(-60%)';
                                zIndex = 1;
                                break;
                            default:
                                transform = 'scale(0.8)';
                                opacity = 0;
                                zIndex = 0;
                        }

                        return (
                            <div 
                                key={card.id} 
                                className="absolute w-full h-full"
                                style={{
                                    transform,
                                    zIndex,
                                    opacity,
                                    transition: 'all 0.8s cubic-bezier(0.77, 0, 0.175, 1)'
                                }}
                            >
                                <div className={`w-full h-full ${cardBaseBg[theme]} rounded-lg shadow-2xl overflow-hidden text-center flex flex-col justify-between items-center border-t-4 ${card.borderColor}`}>
                                    {card.content}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </AnimatedSection>
        </div>
    );
};