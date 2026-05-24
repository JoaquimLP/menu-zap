'use client';

import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  MessageSquare, 
  Share2, 
  Utensils, 
  TrendingUp, 
  ArrowRight,
  TrendingDown,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { getStats, getDishes, getRestaurant, Stats, Dish, Restaurant } from '@/data/mockData';
import AdminLayout from '@/components/AdminLayout';
import DashboardCard from '@/components/DashboardCard';

/**
 * Main Admin Dashboard page.
 * Displays global restaurant metrics, dynamic dish view rankings, and platform summaries.
 */
export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [mostViewedDish, setMostViewedDish] = useState<Dish | null>(null);

  useEffect(() => {
    const loadedStats = getStats();
    const loadedDishes = getDishes();
    const loadedRestaurant = getRestaurant();

    setStats(loadedStats);
    setDishes(loadedDishes);
    setRestaurant(loadedRestaurant);

    // Calculate most viewed dish based on stats
    if (loadedDishes.length > 0 && loadedStats.dishViews) {
      let maxViews = -1;
      let maxDish: Dish | null = null;
      
      loadedDishes.forEach(dish => {
        const views = loadedStats.dishViews[dish.id] || 0;
        if (views > maxViews) {
          maxViews = views;
          maxDish = dish;
        }
      });
      setMostViewedDish(maxDish);
    }
  }, []);

  if (!stats || !restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <span className="text-sm font-semibold text-slate-500">Carregando métricas...</span>
      </div>
    );
  }

  // Calculate some dummy mock metrics for visual aesthetics
  const conversionRate = stats.views > 0 
    ? ((stats.whatsappClicks / stats.views) * 100).toFixed(1) 
    : '0.0';

  // Get top 3 viewed dishes
  const topDishes = [...dishes]
    .map(dish => ({
      ...dish,
      views: stats.dishViews[dish.id] || 0
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 3);

  return (
    <AdminLayout>
      <div className="space-y-8">
        
        {/* Quick welcome status bar */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-brand-orange-500 font-extrabold text-xs uppercase tracking-wider block">
              Restaurante Ativo
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-1 tracking-tight">
              {restaurant.name}
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">
              Link ativo: <a href={`/r/${restaurant.slug}`} target="_blank" className="text-brand-orange-400 underline font-medium">/r/{restaurant.slug}</a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-green-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-300">
              Integrado com WhatsApp: {restaurant.phone}
            </span>
          </div>
        </div>

        {/* Dashboard Grid Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            title="Total de Acessos"
            value={stats.views}
            icon={<Eye size={20} />}
            change={{ value: '+14.2%', isPositive: true }}
            description="desde a última semana"
          />
          <DashboardCard
            title="Cliques no WhatsApp"
            value={stats.whatsappClicks}
            icon={<MessageSquare size={20} className="text-brand-green-600" />}
            change={{ value: '+8.4%', isPositive: true }}
            description="taxa de conversão de pratos"
          />
          <DashboardCard
            title="Compartilhamentos"
            value={stats.shareClicks}
            icon={<Share2 size={20} className="text-indigo-600" />}
            change={{ value: '+22.1%', isPositive: true }}
            description="divulgação boca a boca"
          />
          <DashboardCard
            title="Taxa de Conversão"
            value={`${conversionRate}%`}
            icon={<TrendingUp size={20} className="text-brand-orange-500" />}
            change={{ value: 'Ótima', isPositive: true }}
            description="visitas vs cliques no WhatsApp"
          />
        </div>

        {/* Deep details grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Most viewed dish card detail */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-50 pb-4">
              <div>
                <h4 className="font-display font-extrabold text-slate-800 text-base">
                  Pratos mais Visualizados
                </h4>
                <p className="text-slate-400 text-xs">Ranking de pratos por volume de acessos dos clientes.</p>
              </div>
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                Geral
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {topDishes.map((dish, idx) => {
                const maxViews = Math.max(...topDishes.map(d => d.views), 1);
                const percent = ((dish.views / maxViews) * 100).toFixed(0);
                
                return (
                  <div key={dish.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="text-slate-700">{dish.name}</span>
                      </div>
                      <span className="text-slate-500">{dish.views} visitas ({percent}%)</span>
                    </div>
                    {/* Visual Bar Graph */}
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div 
                        className="h-full bg-brand-orange-500 rounded-full transition-all duration-1000"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Leaders Highlights */}
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h4 className="font-display font-extrabold text-slate-800 text-base border-b border-slate-50 pb-4">
                Destaques de Performance
              </h4>
              
              <div className="mt-5 space-y-5">
                {/* Most Viewed Dish */}
                {mostViewedDish && (
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-orange-50 rounded-xl text-brand-orange-500">
                      <Utensils size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                        Prato Mais Acessado
                      </span>
                      <span className="font-semibold text-sm text-slate-700 block mt-0.5 truncate">
                        {mostViewedDish.name}
                      </span>
                    </div>
                  </div>
                )}

                {/* Most Shared (Mocked as the second most viewed dish or a high engager) */}
                {dishes.length > 1 && (
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
                      <Share2 size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                        Prato Mais Compartilhado
                      </span>
                      <span className="font-semibold text-sm text-slate-700 block mt-0.5 truncate">
                        {dishes[1]?.name || 'Burger Bacon'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Top Promo Performer */}
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 rounded-xl text-brand-green-600">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">
                      Melhor Promoção Ativa
                    </span>
                    <span className="font-semibold text-sm text-slate-700 block mt-0.5 truncate">
                      Burger Bacon (-R$ 4,00)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-semibold uppercase">MenuZap Insights</span>
              <span className="text-xs text-brand-green-600 font-bold bg-brand-green-50 px-2 py-0.5 rounded">
                Saudável
              </span>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
