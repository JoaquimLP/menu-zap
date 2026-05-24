'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Store, 
  Utensils, 
  Tag, 
  QrCode, 
  ExternalLink, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';
import { getRestaurant, Restaurant } from '@/data/mockData';

interface AdminLayoutProps {
  children: React.ReactNode;
}

/**
 * Common layout structure for the admin dashboard.
 * Includes a responsive sidebar navigation and top bar header.
 * 
 * @param {AdminLayoutProps} props The props of the component.
 */
export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);

  // Load restaurant to show in sidebar and link to public page
  useEffect(() => {
    setRestaurant(getRestaurant());
  }, [pathname]); // Reload when pathname changes to sync updates

  const navigationItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Restaurante', href: '/admin/restaurante', icon: Store },
    { name: 'Pratos', href: '/admin/pratos', icon: Utensils },
    { name: 'Promoções', href: '/admin/promocoes', icon: Tag },
    { name: 'QR Code', href: '/admin/qrcode', icon: QrCode },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const activeRestaurantSlug = restaurant?.slug || 'burger-house';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Top Navbar Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-slate-900 text-white shadow-md relative z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-orange-500 flex items-center justify-center">
            <span className="font-display font-extrabold text-white text-base">M</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight">MenuZap <span className="text-xs text-brand-orange-500 font-semibold">Admin</span></span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar - Desktop drawer & Mobile overlay */}
      <aside 
        className={`fixed inset-y-0 left-0 z-20 w-64 bg-slate-900 text-white flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen md:w-64 flex-shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-grow">
          {/* Sidebar Header Brand */}
          <div className="hidden md:flex items-center gap-3 px-6 py-6 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-brand-orange-500 flex items-center justify-center shadow-lg shadow-brand-orange-500/20">
              <span className="font-display font-black text-white text-xl">M</span>
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight block">MenuZap</span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase block">Painel Administrativo</span>
            </div>
          </div>

          {/* Restaurant Badge details */}
          {restaurant && (
            <div className="px-5 py-4 mx-4 mt-4 bg-slate-800/50 rounded-xl border border-slate-800 flex items-center gap-3">
              <img 
                src={restaurant.logo} 
                alt="Logo" 
                className="w-9 h-9 rounded-lg object-cover bg-white"
              />
              <div className="min-w-0">
                <span className="font-display font-semibold text-xs text-slate-300 block truncate">
                  {restaurant.name}
                </span>
                <span className="text-[10px] text-brand-green-500 font-bold block flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500 animate-pulse" />
                  Menu Ativo
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="px-3 py-6 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'bg-brand-orange-500 text-white shadow-md shadow-brand-orange-500/10' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Link to Public Menu */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <Link
            href={`/r/${activeRestaurantSlug}`}
            target="_blank"
            onClick={handleLinkClick}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-brand-orange-500/10 hover:bg-brand-orange-500 text-brand-orange-500 hover:text-white font-semibold rounded-xl text-xs transition-all duration-300 border border-brand-orange-500/20 hover:border-transparent group cursor-pointer"
          >
            <span>Ver Cardápio Público</span>
            <ExternalLink size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
        />
      )}

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-w-0 md:h-screen md:overflow-y-auto">
        {/* Top Header bar for Desktop */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 flex-shrink-0">
          <div>
            <h2 className="font-display font-bold text-slate-800 text-xl">
              {navigationItems.find(item => item.href === pathname)?.name || 'Administração'}
            </h2>
            <p className="text-slate-400 text-xs">
              Bem-vindo de volta! Gerencie seu cardápio em tempo real.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              href={`/r/${activeRestaurantSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <ExternalLink size={14} />
              Visualizar Menu
            </Link>
            <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-500">
                SaaS MenuZap
              </span>
            </div>
          </div>
        </header>

        {/* Content body wrapper */}
        <div className="p-4 md:p-8 flex-grow">
          {children}
        </div>
      </main>
    </div>
  );
}
