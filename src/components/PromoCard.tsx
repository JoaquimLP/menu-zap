'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { Dish, Promotion } from '@/data/mockData';

interface PromoCardProps {
  dish: Dish;
  promo: Promotion;
  restaurantSlug: string;
}

/**
 * A beautiful promotional card component showing special offers.
 * Designed with a premium look, gradients, and subtle badges.
 * 
 * @param {PromoCardProps} props The props of the component.
 */
export default function PromoCard({ dish, promo, restaurantSlug }: PromoCardProps) {
  // Format dates in Portuguese
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-gradient-to-r from-brand-orange-50 to-orange-100/50 border border-brand-orange-100 hover:border-brand-orange-200 transition-all duration-300 shadow-sm w-full">
      {/* Promotion badge */}
      <span className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-brand-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md animate-pulse">
        <Sparkles size={12} className="fill-current" />
        OFERTA
      </span>

      {/* Image container */}
      <div className="relative w-full sm:w-36 h-36 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Content details */}
      <div className="flex flex-col justify-between flex-grow min-w-0">
        <div>
          <h3 className="font-display font-bold text-lg text-slate-800 tracking-tight leading-snug">
            {dish.name}
          </h3>
          <p className="text-brand-orange-600 font-semibold text-sm mt-1 leading-relaxed line-clamp-2">
            {promo.offerPhrase}
          </p>
          <p className="text-slate-500 text-xs mt-1 line-clamp-1">
            {dish.description}
          </p>
        </div>

        {/* Pricing & valid date footer */}
        <div className="flex flex-wrap items-end justify-between gap-3 mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display font-extrabold text-brand-orange-600">
              R$ {promo.promoPrice.toFixed(2).replace('.', ',')}
            </span>
            <span className="text-sm text-slate-400 line-through">
              R$ {dish.price.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-slate-500 text-xs">
              <Calendar size={12} />
              <span>Validade: {formatDate(promo.validUntil)}</span>
            </div>
            
            <Link
              href={`/r/${restaurantSlug}/prato/${dish.id}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-orange-600 hover:text-brand-orange-700 transition-colors cursor-pointer group"
            >
              Ver Detalhes
              <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
