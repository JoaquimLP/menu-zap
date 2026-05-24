'use client';

import React from 'react';
import { MapPin, Clock, ShieldCheck } from 'lucide-react';
import { Restaurant } from '@/data/mockData';
import WhatsAppButton from './WhatsAppButton';
import ShareButton from './ShareButton';

interface RestaurantHeaderProps {
  restaurant: Restaurant;
}

/**
 * Header component for the public restaurant menu page.
 * Renders cover photo, logo, description, current status, and address.
 * 
 * @param {RestaurantHeaderProps} props The props of the component.
 */
export default function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <header className="relative w-full bg-white shadow-sm border-b border-slate-100 pb-5">
      {/* Cover Image Container */}
      <div className="relative h-44 sm:h-60 w-full overflow-hidden bg-slate-900">
        <img
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Profile & Info Container */}
      <div className="max-w-4xl mx-auto px-4 relative -mt-16 flex flex-col items-center sm:items-start sm:flex-row gap-4 sm:gap-6">
        
        {/* Logo Shield */}
        <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-white bg-white shadow-lg flex-shrink-0 relative z-10">
          <img
            src={restaurant.logo}
            alt={`${restaurant.name} Logo`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Details & Actions */}
        <div className="flex-grow text-center sm:text-left mt-2 sm:mt-16 relative z-10 w-full">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
            
            {/* Title & Status Badge */}
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 tracking-tight">
                  {restaurant.name}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-green-50 text-brand-green-600 border border-brand-green-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500 animate-ping" />
                  ABERTO
                </span>
              </div>
              <p className="text-slate-500 text-sm mt-1 sm:mt-0.5 max-w-xl">
                {restaurant.description}
              </p>
            </div>

            {/* Quick Actions for Restaurant Header */}
            <div className="flex items-center justify-center gap-2 mt-2 sm:mt-0">
              <ShareButton
                title={restaurant.name}
                text={`Acesse o cardápio digital do ${restaurant.name} e faça seu pedido direto pelo WhatsApp!`}
                url={shareUrl}
              />
              <WhatsAppButton
                phone={restaurant.phone}
                message={`Olá! Estou acessando o cardápio digital do ${restaurant.name} e gostaria de tirar uma dúvida.`}
                className="!py-2.5 !px-5 !text-sm"
              >
                Conversar
              </WhatsAppButton>
            </div>

          </div>

          {/* Contact Details Footer */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-brand-orange-500" />
              {restaurant.address}
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-slate-400" />
              18h às 23h30
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="flex items-center gap-1.5 text-brand-orange-600 bg-brand-orange-50 px-2 py-0.5 rounded font-bold">
              <ShieldCheck size={14} />
              Entrega Rápida
            </span>
          </div>

        </div>
      </div>
    </header>
  );
}
