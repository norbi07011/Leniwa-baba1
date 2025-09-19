import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { RESTAURANT_PHONE_INTL, RESTAURANT_PHONE, FACEBOOK_URL } from '../constants';
import { AnimatedSection } from '../components/AnimatedSection';
import { FolkArtFlourish } from '../components/icons/FolkArtIcons';

interface PageProps {
  id: string;
}

interface FormErrors {
  date?: string;
  phone?: string;
}

const FaqItem: React.FC<{ q: string, a: string }> = ({ q, a }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-slate-300 dark:border-white/10">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center py-4 text-left"
            >
                <span className="text-lg font-semibold text-text-dark-primary dark:text-light-cream">{q}</span>
                <svg className={`w-6 h-6 text-gold transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <p className="pt-0 pb-4 text-text-dark-secondary dark:text-slate-light">{a}</p>
                </div>
            </div>
        </div>
    );
};

export const ReservationPage: React.FC<PageProps> = ({ id }) => {
    const { t, theme } = useAppContext();
    const [formData, setFormData] = useState({
        date: '',
        time: '18:00',
        people: 2,
        occasion: 'other',
        notes: '',
        reminder: false,
        phone: '',
        email: ''
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({...prev, [name]: undefined}));
        }
    };
    
    const occasions = ['birthday', 'corporate', 'family_dinner', 'family_lunch', 'communion', 'sports', 'karaoke', 'playstation', 'other'];

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.date) {
            newErrors.date = "Date is required.";
        }
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required.";
        } else if (!/^\+?[0-9\s-]{7,}$/.test(formData.phone)) {
            newErrors.phone = "Please enter a valid phone number.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        const { date, time, people, occasion, notes, phone, email } = formData;
        const message = `
*New Reservation Request*
-----------------------------
*Date:* ${date}
*Time:* ${time}
*Guests:* ${people}
*Occasion:* ${t(`occasion_${occasion}`)}
*Notes:* ${notes || 'None'}
*Phone:* ${phone}
*Email:* ${email || 'None'}
-----------------------------
        `.trim().replace(/\n+/g, '\n');
        
        const whatsappUrl = `https://wa.me/${RESTAURANT_PHONE_INTL}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const inputBaseStyles = "mt-1 block w-full bg-slate-100 dark:bg-white/10 border-slate-300 dark:border-white/20 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gold focus:border-gold transition-all duration-300 text-text-dark-primary dark:text-light-cream [&>option]:bg-white [&>option]:text-black dark:[&>option]:bg-slate-800 dark:[&>option]:text-white";

    const pageBg = {
        light: 'bg-primary-light',
        dark: 'bg-primary-dark',
        black: 'bg-primary-black',
    }[theme];

    const formBg = {
        light: 'bg-secondary-light/80',
        dark: 'bg-secondary-dark/50',
        black: 'bg-secondary-black/50',
    }[theme];

    return (
        <div id={id} className={`py-24 ${pageBg} text-text-dark-primary dark:text-light-cream`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-12">
                     <div className="flex justify-center items-center gap-4">
                        <FolkArtFlourish className="text-gold/50 hidden md:block" />
                        <h1 className="text-5xl md:text-7xl font-bold text-gold font-serif">{t('reservation_title')}</h1>
                        <FolkArtFlourish className="text-gold/50 transform scale-x-[-1] hidden md:block" />
                    </div>
                    <p className="mt-4 text-xl text-text-dark-secondary dark:text-slate-light max-w-3xl mx-auto">{t('reservation_subtitle')}</p>
                </AnimatedSection>
                
                <div className="grid lg:grid-cols-5 gap-12">
                    {/* Form */}
                    <form onSubmit={handleSubmit} noValidate className={`lg:col-span-3 ${formBg} p-8 rounded-lg border border-slate-200 dark:border-gold/20 backdrop-blur-lg shadow-xl`}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <div>
                                <label htmlFor="date" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_date')}</label>
                                <input type="date" name="date" id="date" required value={formData.date} onChange={handleInputChange} className={`${inputBaseStyles} ${errors.date ? 'border-red-500 animate-shake' : ''}`}/>
                            </div>
                            <div>
                                <label htmlFor="time" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_time')}</label>
                                <input type="time" name="time" id="time" step="1800" required value={formData.time} onChange={handleInputChange} className={inputBaseStyles}/>
                            </div>
                             <div>
                                <label htmlFor="people" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_people')}</label>
                                <select name="people" id="people" required value={formData.people} onChange={handleInputChange} className={inputBaseStyles}>
                                    {[...Array(20)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                                </select>
                            </div>
                             <div>
                                <label htmlFor="occasion" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_occasion')}</label>
                                <select name="occasion" id="occasion" value={formData.occasion} onChange={handleInputChange} className={inputBaseStyles}>
                                     {occasions.map(occ => <option key={occ} value={occ}>{t(`occasion_${occ}`)}</option>)}
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="notes" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_notes')}</label>
                                <textarea name="notes" id="notes" rows={3} value={formData.notes} onChange={handleInputChange} className={inputBaseStyles}></textarea>
                            </div>
                             <div className="md:col-span-2">
                                <label htmlFor="phone" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_phone')}</label>
                                <input type="tel" name="phone" id="phone" required value={formData.phone} onChange={handleInputChange} className={`${inputBaseStyles} ${errors.phone ? 'border-red-500 animate-shake' : ''}`}/>
                            </div>
                             <div className="md:col-span-2">
                                <label htmlFor="email" className="block text-sm font-medium text-text-dark-secondary dark:text-slate-light">{t('form_email')}</label>
                                <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} className={inputBaseStyles}/>
                            </div>
                        </div>
                        <div className="mt-6 flex items-start">
                            <div className="flex items-center h-5">
                                <input id="reminder" name="reminder" type="checkbox" checked={formData.reminder} onChange={handleInputChange} className="focus:ring-gold h-4 w-4 text-gold border-gray-300 rounded"/>
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="reminder" className="font-medium text-text-dark-secondary dark:text-slate-light">{t('form_reminder')}</label>
                            </div>
                        </div>
                        <button type="submit" className="mt-8 w-full bg-gold text-primary-dark font-bold py-3 px-4 rounded-md text-lg hover:bg-yellow-300 transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg">{t('send_reservation_whatsapp')}</button>
                    </form>

                    {/* Info & FAQ */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <p className="text-center p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-500/50 rounded-lg">{t('reservation_confirmation_info')}</p>
                            <p className="mt-4 text-center p-4 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 border border-yellow-200 dark:border-yellow-500/50 rounded-lg">{t('reservation_large_group_info')}</p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gold mb-4">{t('faq_title')}</h3>
                            <FaqItem q={t('faq1_q')} a={t('faq1_a')} />
                            <FaqItem q={t('faq2_q')} a={t('faq2_a')} />
                            <FaqItem q={t('faq3_q')} a={t('faq3_a')} />
                        </div>
                         <div className="space-y-4">
                            <a href={`tel:${RESTAURANT_PHONE}`} className="block w-full text-center bg-green-600 text-white font-bold py-3 px-4 rounded-md text-lg hover:bg-green-500 transition-colors duration-300 active:scale-95">{t('call_now')}</a>
                            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-blue-600 text-white font-bold py-3 px-4 rounded-md text-lg hover:bg-blue-500 transition-colors duration-300 active:scale-95">{t('view_daily_menu_facebook')}</a>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};