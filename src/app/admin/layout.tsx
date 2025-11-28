import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, FileText, LogOut } from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-xl font-bold">Admin Panel</h2>
                </div>

                <nav className="flex-grow p-4 space-y-2">
                    <Link href="/admin" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/admin/articles/new" className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <FileText size={20} />
                        <span>Yeni Yazı Ekle</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <Link href="/" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white transition-colors">
                        <LogOut size={20} />
                        <span>Siteye Dön</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8">
                {children}
            </main>
        </div>
    );
}
