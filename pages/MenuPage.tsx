import React, { useState, useEffect } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { MENU_DATA, FACEBOOK_URL } from '../constants';
import { MenuItem } from '../types';
import { SoupIcon, MainCourseIcon, DumplingIcon, DessertIcon, DrinkIcon } from '../components/icons/MenuIcons';
import { AnimatedSection } from '../components/AnimatedSection';
import { FolkArtCorner, FolkArtFlourish } from '../components/icons/FolkArtIcons';

interface PageProps {
  id: string;
}

// Helper function to get image path for menu items
const getMenuImagePath = (imageId: number): string => {
  // Map imageId to your uploaded images (menu 1-11)
  // For imageId > 11, cycle through the available images
  const imageNumber = ((imageId - 1) % 11) + 1;
  return `/images/menu/menu  (${imageNumber}).jpg`;
};

const LightboxModal: React.FC<{ item: MenuItem; onClose: () => void }> = ({ item, onClose }) => {
    const { t } = useAppContext();
    
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-lg flex items-center justify-center z-[100] animate-fadeIn p-4"
            onClick={onClose}
        >
            <div 
                className="relative bg-secondary-light dark:bg-secondary-dark w-full max-w-4xl max-h-[90vh] rounded-lg shadow-2xl overflow-hidden flex flex-col md:flex-row border-2 border-gold/30"
                onClick={e => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-3 right-3 z-20 bg-black/40 text-white rounded-full p-2 hover:scale-110 hover:bg-black/60 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
                
                <div className="w-full md:w-1/2 h-64 md:h-auto flex-shrink-0">
                    <img 
                        src={getMenuImagePath(item.imageId)} 
                        alt={t(item.name)} 
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto">
                    <h2 className="text-3xl lg:text-4xl font-bold font-serif text-gold">{t(item.name)}</h2>
                    <p className="mt-4 text-text-dark-secondary dark:text-slate-light leading-relaxed">{t(item.description)}</p>
                </div>
            </div>
        </div>
    );
};

const categoryIcons: { [key: string]: React.FC<{ className?: string }> } = {
  category_soups: SoupIcon,
  category_main_courses: MainCourseIcon,
  category_dumplings: DumplingIcon,
  category_desserts: DessertIcon,
  category_drinks: DrinkIcon,
};

export const MenuPage: React.FC<PageProps> = ({ id }) => {
    const { t, theme } = useAppContext();
    const [activeTab, setActiveTab] = useState(MENU_DATA[0].category);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);

    const activeCategoryItems = MENU_DATA.find(cat => cat.category === activeTab)?.items || [];

    useEffect(() => {
        const firstItem = MENU_DATA.find(cat => cat.category === activeTab)?.items[0];
        setHoveredItem(firstItem || null);
    }, [activeTab]);


    const pageBg = {
        light: 'bg-primary-light',
        dark: 'bg-primary-dark',
        black: 'bg-primary-black',
    }[theme];

    const menuListBg = {
        light: 'bg-secondary-light/80',
        dark: 'bg-secondary-dark/50',
        black: 'bg-secondary-black/50',
    }[theme];

    const ctaBg = {
        light: 'bg-secondary-light',
        dark: 'bg-secondary-dark',
        black: 'bg-secondary-black',
    }[theme];

    return (
        <>
        <div 
            id={id}
            className={`py-24 ${pageBg} text-text-dark-primary dark:text-light-cream relative`} 
            style={{
                backgroundImage: "url('/images/menu/tło.png')",
                backgroundAttachment: 'fixed',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Dark overlay to ensure text readability */}
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection className="text-center mb-16">
                    <div className="flex justify-center items-center gap-4">
                        <FolkArtFlourish className="text-gold/50 hidden md:block" />
                        <h1 className="text-5xl md:text-7xl font-bold text-gold font-serif tracking-wider">{t('menu_title')}</h1>
                        <FolkArtFlourish className="text-gold/50 transform scale-x-[-1] hidden md:block" />
                    </div>
                    <p className="mt-4 text-xl text-text-dark-secondary dark:text-slate-light max-w-2xl mx-auto">{t('menu_subtitle')}</p>
                </AnimatedSection>

                {/* Tabs */}
                <AnimatedSection delay="duration-700">
                    <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
                        {MENU_DATA.map(({ category }) => {
                            const Icon = categoryIcons[category];
                            const isActive = activeTab === category;
                            return (
                                <button
                                    key={category}
                                    onClick={() => setActiveTab(category)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm md:text-base font-semibold transition-all duration-300 border-2 transform active:scale-95 ${
                                        isActive
                                            ? 'bg-gold text-primary-dark border-gold shadow-md'
                                            : 'bg-transparent border-slate-300 dark:border-slate-dark text-text-dark-secondary dark:text-slate-light hover:border-gold hover:text-gold'
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{t(category)}</span>
                                </button>
                            );
                        })}
                    </div>
                </AnimatedSection>
                
                {/* Menu Content */}
                <AnimatedSection delay="duration-1000">
                    {/* Desktop Layout: List + Preview */}
                    <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left Column: Menu List */}
                        <div className={`relative ${menuListBg} p-2 sm:p-6 rounded-lg border border-gold/20 dark:border-gold/10 backdrop-blur-lg overflow-hidden shadow-xl`}>
                            <FolkArtCorner className="absolute -top-1 -left-1 text-gold/20 w-20 h-20 opacity-70 pointer-events-none" />
                            <FolkArtCorner className="absolute -top-1 -right-1 text-gold/20 w-20 h-20 opacity-70 pointer-events-none transform rotate-90" />
                            <FolkArtCorner className="absolute -bottom-1 -left-1 text-gold/20 w-20 h-20 opacity-70 pointer-events-none transform -rotate-90" />
                            <FolkArtCorner className="absolute -bottom-1 -right-1 text-gold/20 w-20 h-20 opacity-70 pointer-events-none transform rotate-180" />
                            
                            <div className="relative z-10">
                                {activeCategoryItems.map((item) => (
                                    <div
                                        key={item.name}
                                        onClick={() => setSelectedItem(item)}
                                        onMouseEnter={() => setHoveredItem(item)}
                                        className="flex items-center space-x-4 md:space-x-6 py-4 border-b border-gold/20 dark:border-gold/10 group last:border-b-0 cursor-pointer hover:bg-gold/5 dark:hover:bg-gold/10 transition-colors duration-300 -mx-6 px-6"
                                    >
                                        <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-md overflow-hidden border-2 border-gold/20 group-hover:border-gold transition-all duration-300">
                                            <img 
                                                src={getMenuImagePath(item.imageId)}
                                                alt={t(item.name)}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="text-xl md:text-2xl font-semibold font-serif text-text-dark-primary dark:text-light-cream group-hover:text-gold transition-colors duration-300">{t(item.name)}</h3>
                                            <p className="mt-1 text-text-dark-secondary dark:text-slate-light/80 text-sm leading-relaxed hidden lg:block">{t(item.description)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Image Preview */}
                        <div className="relative">
                            <div className="sticky top-24">
                                {hoveredItem && (
                                    <div className="relative rounded-lg overflow-hidden shadow-xl border-2 border-gold/20">
                                        <img
                                            key={hoveredItem.imageId} // Re-trigger animation on change
                                            src={getMenuImagePath(hoveredItem.imageId)}
                                            alt={t(hoveredItem.name)}
                                            className="w-full h-full object-cover aspect-[4/5] animate-fadeIn"
                                        />
                                        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                                            <h3 className="text-2xl font-bold font-serif text-gold drop-shadow-lg">{t(hoveredItem.name)}</h3>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Mobile & Tablet Layout: Card Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-6">
                        {activeCategoryItems.map((item) => (
                            <div
                                key={item.name}
                                onClick={() => setSelectedItem(item)}
                                className="group relative rounded-lg overflow-hidden shadow-lg cursor-pointer border-2 border-gold/10 hover:border-gold/40 hover:shadow-gold/20 transition-all duration-300 transform active:scale-95"
                                role="button"
                                tabIndex={0}
                                aria-label={`View details for ${t(item.name)}`}
                            >
                                <img 
                                    src={getMenuImagePath(item.imageId)}
                                    alt={t(item.name)}
                                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-4 w-full">
                                    <h3 className="text-xl font-semibold font-serif text-white group-hover:text-gold transition-colors duration-300 drop-shadow-md">{t(item.name)}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* Facebook CTA Section */}
                <AnimatedSection className="mt-24">
                  <div className={`relative p-10 md:p-16 text-center ${ctaBg} rounded-lg overflow-hidden border-2 border-gold/30 shadow-xl`}>
                     <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: "url('https://picsum.photos/1200/400?random=10')"}}></div>
                      <div className="relative z-10">
                          <h2 className="text-3xl md:text-4xl font-bold text-text-dark-primary dark:text-light-cream mb-4">{t('daily_menu_facebook')}</h2>
                          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-gold text-primary-dark font-bold py-4 px-10 rounded-full text-xl hover:bg-yellow-300 transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg">
                              {t('view_daily_menu_facebook')}
                          </a>
                      </div>
                  </div>
                </AnimatedSection>
            </div>
        </div>
        {selectedItem && <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
        </>
    );
};
