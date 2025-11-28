"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Menu, X, Facebook, Twitter, Instagram, Youtube, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { t, language, setLanguage } = useLanguage();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                {/* Top Bar (Socials & Search) */}
                <div className="hidden md:flex justify-between items-center py-2 border-b border-gray-100 text-sm text-gray-600">
                    <div className="flex items-center space-x-4">
                        <Link href="#" className="hover:text-red-600 transition-colors"><Facebook size={16} /></Link>
                        <Link href="#" className="hover:text-red-600 transition-colors"><Twitter size={16} /></Link>
                        <Link href="#" className="hover:text-red-600 transition-colors"><Instagram size={16} /></Link>
                        <Link href="#" className="hover:text-red-600 transition-colors"><Youtube size={16} /></Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        {/* Language Switcher */}
                        <div className="flex items-center space-x-2 border-r border-gray-200 pr-4 mr-2">
                            <Globe size={14} />
                            <button
                                onClick={() => setLanguage('th')}
                                className={`hover:text-red-600 ${language === 'th' ? 'font-bold text-red-600' : ''}`}
                            >
                                TH
                            </button>
                            <span>|</span>
                            <button
                                onClick={() => setLanguage('en')}
                                className={`hover:text-red-600 ${language === 'en' ? 'font-bold text-red-600' : ''}`}
                            >
                                EN
                            </button>
                            <span>|</span>
                            <button
                                onClick={() => setLanguage('tr')}
                                className={`hover:text-red-600 ${language === 'tr' ? 'font-bold text-red-600' : ''}`}
                            >
                                TR
                            </button>
                        </div>

                        <span>{t('nav_about')}</span>
                        <span>|</span>
                        <span>{t('nav_contact')}</span>
                    </div>
                </div>

                {/* Main Header */}
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0">
                        <div className="relative h-12 w-48">
                            <Image
                                src="/images/logo.png"
                                alt="İnsan ve Hayat"
                                fill
                                className="object-contain object-left"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6 font-medium text-gray-800 text-sm lg:text-base">
                        <Link href="/" className="hover:text-red-600 transition-colors uppercase">{t('nav_home')}</Link>
                        <Link href="/category/gundem" className="hover:text-red-600 transition-colors uppercase">{t('nav_agenda')}</Link>
                        <Link href="/category/saglik" className="hover:text-red-600 transition-colors uppercase">{t('nav_health')}</Link>
                        <Link href="/category/hayat" className="hover:text-red-600 transition-colors uppercase">{t('nav_life')}</Link>
                        <Link href="/category/aile" className="hover:text-red-600 transition-colors uppercase">{t('nav_family')}</Link>
                        <Link href="/category/kultur" className="hover:text-red-600 transition-colors uppercase">{t('nav_culture')}</Link>
                        <button className="text-gray-600 hover:text-red-600">
                            <Search size={20} />
                        </button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center space-x-4 md:hidden">
                        {/* Mobile Language Switcher (Simplified) */}
                        <div className="flex items-center space-x-1 text-sm font-bold">
                            <button onClick={() => setLanguage('th')} className={language === 'th' ? 'text-red-600' : 'text-gray-500'}>TH</button>
                            <span className="text-gray-300">/</span>
                            <button onClick={() => setLanguage('en')} className={language === 'en' ? 'text-red-600' : 'text-gray-500'}>EN</button>
                        </div>

                        <button
                            className="text-gray-800"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top-5">
                        <nav className="flex flex-col space-y-4 text-gray-800 font-medium">
                            <Link href="/" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_home')}</Link>
                            <Link href="/category/gundem" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_agenda')}</Link>
                            <Link href="/category/saglik" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_health')}</Link>
                            <Link href="/category/hayat" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_life')}</Link>
                            <Link href="/category/aile" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_family')}</Link>
                            <Link href="/category/kultur" className="hover:text-red-600 uppercase" onClick={() => setIsMenuOpen(false)}>{t('nav_culture')}</Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
