'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Search, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { 
  getRestaurant, 
  getDishes, 
  getPromotions, 
  incrementViews,
  Restaurant, 
  Dish, 
  Promotion 
} from '@/data/mockData';
import RestaurantHeader from '@/components/RestaurantHeader';
import ProductCard from '@/components/ProductCard';
import PromoCard from '@/components/PromoCard';

/**
 * Public catalog view of a restaurant. This is the page accessed via QR Code.
 * It features category filters, real-time search, promotions slider, and product list.
 */
export default function RestaurantPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [activeFilter, setActiveFilter] = useState<'todos' | 'destaques' | 'promocoes'>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load and initialize data
  useEffect(() => {
    const loadedRestaurant = getRestaurant();
    
    // Safety check: redirect to default demo if slug mismatch (for MVP simplicity)
    if (slug && loadedRestaurant.slug !== slug && slug === 'burger-house') {
      // Just keep going using the current restaurant loaded
    }

    setRestaurant(loadedRestaurant);
    setDishes(getDishes().filter(dish => dish.active));
    setPromotions(getPromotions().filter(promo => promo.active));
    
    // Increment access view metric
    incrementViews();
  }, [slug]);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <AlertCircle size={32} />
        </div>
        <h1 className="font-display font-bold text-xl text-slate-800">Carregando cardápio...</h1>
        <p className="text-slate-400 text-sm mt-1">Buscando informações do restaurante piloto.</p>
      </div>
    );
  }

  // Get unique categories of active dishes
  const categories = ['todas', ...Array.from(new Set(dishes.map(dish => dish.category)))];

  // Map promotions to their corresponding dishes for quick lookup
  const promoDishes = promotions.map(promo => {
    const dish = dishes.find(d => d.id === promo.dishId);
    return { promo, dish };
  }).filter(item => item.dish !== undefined) as { promo: Promotion; dish: Dish }[];

  // Filter and search logic
  const filteredDishes = dishes.filter(dish => {
    // 1. Tab Filters (todos, destaques, promocoes)
    if (activeFilter === 'destaques' && !dish.featured) return false;
    if (activeFilter === 'promocoes') {
      const hasPromo = promotions.some(p => p.dishId === dish.id && p.active);
      if (!hasPromo) return false;
    }

    // 2. Category Dropdown/Pill Selector Filter
    if (selectedCategory !== 'todas' && dish.category !== selectedCategory) return false;

    // 3. Text Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchesName = dish.name.toLowerCase().includes(query);
      const matchesDesc = dish.description.toLowerCase().includes(query);
      const matchesCat = dish.category.toLowerCase().includes(query);
      return matchesName || matchesDesc || matchesCat;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20 flex flex-col">
      {/* Restaurant Info Header */}
      <RestaurantHeader restaurant={restaurant} />

      <main className="max-w-4xl mx-auto px-4 w-full flex-grow mt-6">
        
        {/* Promos Section (only visible if there are active promos and on "Todos" or "Promos" filters) */}
        {promoDishes.length > 0 && activeFilter !== 'destaques' && (
          <section className="mb-8">
            <h2 className="font-display font-extrabold text-slate-800 text-lg sm:text-xl flex items-center gap-1.5 mb-4">
              <Sparkles size={18} className="text-brand-orange-500 fill-current" />
              Promoções em Destaque
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {promoDishes.map(({ promo, dish }) => (
                <PromoCard 
                  key={promo.id} 
                  dish={dish} 
                  promo={promo} 
                  restaurantSlug={restaurant.slug}
                />
              ))}
            </div>
          </section>
        )}

        {/* Filters and Search Bar Container */}
        <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm mb-6 sticky top-20 z-10">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Tab select (Todos / Destaques / Promos) */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl self-start w-full sm:w-auto">
              <button
                onClick={() => { setActiveFilter('todos'); setSelectedCategory('todas'); }}
                className={`flex-grow sm:flex-initial text-center px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  activeFilter === 'todos'
                    ? 'bg-white text-brand-orange-500 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => { setActiveFilter('destaques'); setSelectedCategory('todas'); }}
                className={`flex-grow sm:flex-initial text-center px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                  activeFilter === 'destaques'
                    ? 'bg-white text-brand-orange-500 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Destaques
              </button>
              {promotions.length > 0 && (
                <button
                  onClick={() => { setActiveFilter('promocoes'); setSelectedCategory('todas'); }}
                  className={`flex-grow sm:flex-initial text-center px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                    activeFilter === 'promocoes'
                      ? 'bg-white text-brand-orange-500 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Promoções
                </button>
              )}
            </div>

            {/* Right side input and select filters */}
            <div className="flex items-center gap-2 flex-grow sm:flex-initial w-full sm:w-auto">
              {/* Search Bar Input */}
              <div className="relative flex-grow sm:max-w-xs w-full">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar prato..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl text-sm border border-slate-200 focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-all bg-slate-50/50"
                />
              </div>

              {/* Category Pill Select Dropdown (Active only when filter is not strict Destaque or Promo) */}
              {activeFilter === 'todos' && (
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white font-semibold text-slate-600 focus:outline-none focus:border-brand-orange-500 transition-all cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'todas' ? 'Categorias' : cat}
                    </option>
                  ))}
                </select>
              )}
            </div>

          </div>

        </section>

        {/* Dish Catalog Grid List */}
        <section>
          {filteredDishes.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDishes.map((dish) => (
                <ProductCard 
                  key={dish.id} 
                  dish={dish} 
                  restaurant={restaurant} 
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center max-w-md mx-auto mt-10">
              <div className="w-14 h-14 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={24} />
              </div>
              <h3 className="font-display font-bold text-slate-800 text-base">Nenhum prato encontrado</h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                Tente alterar os termos da busca ou selecionar outra categoria.
              </p>
            </div>
          )}
        </section>

      </main>

      {/* Floating simulator Admin button (helps in presentation) */}
      <div className="fixed bottom-6 right-6 z-20">
        <button
          onClick={() => router.push('/admin')}
          className="flex items-center gap-1.5 px-4 py-3 rounded-full bg-slate-900 text-white font-semibold text-xs shadow-xl border border-slate-800 hover:bg-slate-800 transition-all cursor-pointer"
        >
          <span>Painel Admin</span>
        </button>
      </div>
    </div>
  );
}
