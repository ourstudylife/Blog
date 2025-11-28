"use client";

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-white pt-12 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">İnsan ve Hayat</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {t('footer_desc')}
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">{t('quick_links')}</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link href="/" className="hover:text-white">{t('nav_home')}</Link></li>
                            <li><Link href="/about" className="hover:text-white">{t('nav_about')}</Link></li>
                            <li><Link href="/contact" className="hover:text-white">{t('nav_contact')}</Link></li>
                            <li><Link href="/admin" className="hover:text-white">{t('admin_panel')}</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Social */}
                    <div>
                        <h3 className="text-lg font-bold mb-4">{t('follow_us')}</h3>
                        <div className="flex space-x-4">
                            <Link href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="bg-gray-800 p-2 rounded-full hover:bg-red-600 transition-colors"><Youtube size={20} /></Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} İnsan ve Hayat. {t('rights_reserved')}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
