'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Calendar, ChevronRight, AlertCircle } from 'lucide-react';
import { 
  getRestaurant, 
  getDishes, 
  getPromotions, 
  incrementDishViews,
  Restaurant, 
  Dish, 
  Promotion 
} from '@/data/mockData';
import WhatsAppButton from '@/components/WhatsAppButton';
import ShareButton from '@/components/ShareButton';

/**
 * Dish details page, featuring a detailed view of a selected plate.
 * Shows description, normal/promotional prices, offer details, and actions.
 */
export default function DishDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const id = params?.id as string;

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [dish, setDish] = useState<Dish | null>(null);
  const [promo, setPromo] = useState<Promotion | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadedRestaurant = getRestaurant();
    const loadedDishes = getDishes();
    const loadedPromotions = getPromotions();

    const currentDish = loadedDishes.find(d => d.id === id);
    if (!currentDish) return;

    const currentPromo = loadedPromotions.find(p => p.dishId === id && p.active);

    setRestaurant(loadedRestaurant);
    setDish(currentDish);
    setPromo(currentPromo || null);

    // Increment metrics counter for specific dish views
    incrementDishViews(id);
  }, [id]);

  if (!dish || !restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <AlertCircle size={32} />
        </div>
        <h1 className="font-display font-bold text-xl text-slate-800">Prato não encontrado</h1>
        <p className="text-slate-400 text-sm mt-1">Este item pode ter sido removido ou está inativo no momento.</p>
        <Link 
          href={`/r/${slug || 'burger-house'}`}
          className="mt-6 inline-flex items-center gap-1 bg-brand-orange-500 hover:bg-brand-orange-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all"
        >
          <ArrowLeft size={16} />
          Voltar para o Cardápio
        </Link>
      </div>
    );
  }

  const isPromo = promo !== null;
  const currentPrice = isPromo ? promo.promoPrice : dish.price;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const whatsappMessage = `Olá! Gostaria de fazer o pedido do prato: ${dish.name}${isPromo ? ' (Em Promoção!)' : ''}.
Preço: R$ ${currentPrice.toFixed(2).replace('.', ',')}
Por favor, confirme a disponibilidade.`;

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16 flex flex-col">
      {/* Dynamic top bar navigation */}
      <nav className="glass-effect sticky top-0 z-30 px-4 py-4 border-b border-slate-100 flex items-center justify-between">
        <button
          onClick={() => router.push(`/r/${restaurant.slug}`)}
          className="inline-flex items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
          <span>Cardápio</span>
          <ChevronRight size={12} />
          <span className="text-slate-600 truncate max-w-[120px]">{dish.name}</span>
        </div>
        <ShareButton
          title={dish.name}
          text={`Olha que delícia o prato "${dish.name}" do ${restaurant.name}!`}
          url={shareUrl}
          className="!p-2.5"
        />
      </nav>

      <main className="max-w-xl mx-auto px-4 w-full mt-6 flex-grow">
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
          {/* Big Featured Image Container */}
          <div className="relative aspect-4/3 w-full bg-slate-100">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
            {isPromo && (
              <span className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-brand-orange-500 text-white text-sm font-bold px-3.5 py-1.5 rounded-full shadow-md animate-pulse">
                <Sparkles size={14} className="fill-current" />
                OFERTA ESPECIAL
              </span>
            )}
          </div>

          {/* Dish Information Details */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-brand-orange-600 bg-brand-orange-50 px-2.5 py-1 rounded-full uppercase inline-block mb-2">
                  {dish.category}
                </span>
                <h1 className="font-display font-black text-slate-800 text-2xl sm:text-3xl tracking-tight leading-tight">
                  {dish.name}
                </h1>
              </div>
            </div>

            <p className="text-slate-500 text-sm sm:text-base mt-4 leading-relaxed">
              {dish.description}
            </p>

            {/* Promo Info Box Banner */}
            {isPromo && (
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-brand-orange-50 to-orange-100/35 border border-brand-orange-100/60">
                <p className="text-brand-orange-600 font-bold text-xs flex items-center gap-1">
                  <Sparkles size={14} className="fill-current" />
                  SOBRE A OFERTA
                </p>
                <p className="text-slate-700 font-semibold text-sm mt-1 leading-relaxed">
                  {promo.offerPhrase}
                </p>
                <div className="flex items-center gap-1 text-slate-400 text-xs mt-3 font-medium">
                  <Calendar size={12} />
                  <span>Promoção válida até: {formatDate(promo.validUntil)}</span>
                </div>
              </div>
            )}

            {/* Pricing Section Banner */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                  Valor do prato
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-display font-extrabold text-slate-800 tracking-tight">
                    R$ {currentPrice.toFixed(2).replace('.', ',')}
                  </span>
                  {isPromo && (
                    <span className="text-sm text-slate-400 line-through">
                      R$ {dish.price.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 bg-brand-green-50/50 border border-brand-green-100 rounded-xl px-3 py-2 text-xs font-bold text-brand-green-600">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green-500 animate-ping" />
                Disponível Agora
              </div>
            </div>

            {/* Big Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <WhatsAppButton
                phone={restaurant.phone}
                message={whatsappMessage}
                className="w-full !py-4 !text-sm !rounded-2xl"
              >
                Fazer pedido via WhatsApp
              </WhatsAppButton>

              <button
                onClick={() => router.push(`/r/${restaurant.slug}`)}
                className="w-full text-center py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition-colors cursor-pointer"
              >
                Voltar para o Cardápio Completo
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
