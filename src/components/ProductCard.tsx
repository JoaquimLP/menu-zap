'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, ArrowRight, Sparkles } from 'lucide-react';
import { Dish, Restaurant } from '@/data/mockData';
import WhatsAppButton from './WhatsAppButton';
import ShareButton from './ShareButton';

interface ProductCardProps {
  dish: Dish;
  restaurant: Restaurant;
}

/**
 * A product card representing a dish in the public restaurant catalog.
 * Highly responsive, featuring image effects, pricing tags, and call-to-actions.
 * 
 * @param {ProductCardProps} props The props of the component.
 */
export default function ProductCard({ dish, restaurant }: ProductCardProps) {
  const isPromo = dish.promoPrice !== undefined && dish.promoPrice > 0;
  const currentPrice = isPromo ? (dish.promoPrice as number) : dish.price;
  const shareUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/r/${restaurant.slug}/prato/${dish.id}`
    : '';

  const whatsappMessage = `Olá! Gostaria de fazer o pedido do prato: ${dish.name}${isPromo ? ' (Em Promoção!)' : ''}.
Preço: R$ ${currentPrice.toFixed(2).replace('.', ',')}
Por favor, confirme a disponibilidade.`;

  return (
    <div 
      className="flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 group"
      id={`dish-card-${dish.id}`}
    >
      {/* Product Image Section */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 flex-shrink-0">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Promo tag */}
        {isPromo && (
          <span className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-brand-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            <Sparkles size={12} className="fill-current" />
            PROMO
          </span>
        )}

        {/* View Details quick link hover */}
        <Link 
          href={`/r/${restaurant.slug}/prato/${dish.id}`}
          className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/95 text-slate-800 font-semibold rounded-full shadow text-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={16} />
            Ver Prato
          </span>
        </Link>
      </div>

      {/* Info details */}
      <div className="flex flex-col flex-grow p-4 justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-slate-800 text-base leading-snug tracking-tight group-hover:text-brand-orange-500 transition-colors">
              {dish.name}
            </h3>
            {dish.featured && (
              <span className="text-[10px] font-extrabold tracking-wider text-brand-orange-600 bg-brand-orange-50 px-2 py-0.5 rounded uppercase">
                Destaque
              </span>
            )}
          </div>
          <p className="text-slate-500 text-xs mt-1 leading-relaxed line-clamp-2">
            {dish.description}
          </p>
        </div>

        {/* Action footer */}
        <div className="mt-4 pt-3 border-t border-slate-50">
          {/* Pricing Row */}
          <div className="flex items-baseline gap-1.5 mb-3">
            <span className="text-lg font-display font-extrabold text-slate-800">
              R$ {currentPrice.toFixed(2).replace('.', ',')}
            </span>
            {isPromo && (
              <span className="text-xs text-slate-400 line-through">
                R$ {dish.price.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>

          {/* Buttons Row */}
          <div className="flex items-center gap-2">
            <WhatsAppButton
              phone={restaurant.phone}
              message={whatsappMessage}
              className="flex-grow !px-3 !py-2 !text-xs !rounded-xl"
            >
              Pedir
            </WhatsAppButton>

            <Link
              href={`/r/${restaurant.slug}/prato/${dish.id}`}
              className="inline-flex items-center justify-center p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-brand-orange-500 hover:bg-slate-50 transition-colors cursor-pointer"
              title="Detalhes do prato"
            >
              <ArrowRight size={18} />
            </Link>

            <ShareButton
              title={dish.name}
              text={`Olha que delícia o prato "${dish.name}" do ${restaurant.name}!`}
              url={shareUrl}
              className="!p-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
