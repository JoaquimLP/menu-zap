'use client';

import React, { useState, useEffect } from 'react';
import { 
  Store, 
  Phone, 
  MapPin, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Save, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { getRestaurant, saveRestaurant, Restaurant } from '@/data/mockData';
import AdminLayout from '@/components/AdminLayout';

/**
 * Admin screen for editing restaurant information.
 * Binds form values to localStorage-based state and provides live previews.
 */
export default function AdminRestaurantSettings() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [logo, setLogo] = useState('');
  const [slug, setSlug] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [description, setDescription] = useState('');
  
  const [isSaved, setIsSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const res = getRestaurant();
    setRestaurant(res);
    setName(res.name);
    setPhone(res.phone);
    setAddress(res.address);
    setLogo(res.logo);
    setSlug(res.slug);
    setCoverImage(res.coverImage);
    setDescription(res.description);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(false);
    setErrorMsg('');

    if (!name.trim() || !phone.trim() || !address.trim() || !slug.trim()) {
      setErrorMsg('Todos os campos obrigatórios (*) devem ser preenchidos.');
      return;
    }

    // Format phone to strip out formatting
    const cleanPhone = phone.replace(/\D/g, '');

    // Format slug (replace spaces and specials with dash)
    const cleanSlug = slug
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-');

    const updatedRestaurant: Restaurant = {
      id: restaurant?.id || 'rest-id',
      name,
      phone: cleanPhone,
      address,
      logo: logo || 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=150&h=150&fit=crop&q=80',
      slug: cleanSlug,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=1200&h=400&fit=crop&q=80',
      description,
    };

    saveRestaurant(updatedRestaurant);
    setRestaurant(updatedRestaurant);
    setSlug(cleanSlug); // Sync formatting
    setIsSaved(true);
    
    // Hide toast after 3s
    setTimeout(() => setIsSaved(false), 3000);
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <span className="text-sm font-semibold text-slate-500">Carregando dados...</span>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Breadcrumb section header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-xl">
              Configurações do Restaurante
            </h3>
            <p className="text-slate-400 text-xs">
              Atualize as informações comerciais públicas e links de redirecionamento.
            </p>
          </div>
        </div>

        {/* Saved Alert Toast Notification */}
        {isSaved && (
          <div className="flex items-center gap-2 p-4 rounded-2xl bg-brand-green-50 border border-brand-green-100 text-brand-green-700 text-sm font-semibold animate-pulse shadow-sm">
            <CheckCircle2 size={18} />
            <span>Configurações salvas com sucesso! As alterações já estão ativas no cardápio público.</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="flex items-center gap-2 p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-700 text-sm font-semibold shadow-sm animate-bounce">
            <AlertTriangle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="res-name" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Nome do Restaurante *
              </label>
              <div className="relative">
                <Store size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Burger House"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div className="space-y-1.5">
              <label htmlFor="res-phone" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                WhatsApp de Recebimento *
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex: 5511999999999 (Código do país + DDD + Número)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Inclua o 55 do país. Não use parênteses ou traços.</p>
            </div>

            {/* URL/Slug */}
            <div className="space-y-1.5">
              <label htmlFor="res-slug" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Slug / Link Público *
              </label>
              <div className="relative">
                <LinkIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="Ex: burger-house"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Link final:{' '}
                <span className="font-semibold text-brand-orange-600 bg-brand-orange-50/50 px-1 py-0.5 rounded">
                  /r/{slug || 'restaurante'}
                </span>
              </p>
            </div>

            {/* Logo Image URL */}
            <div className="space-y-1.5">
              <label htmlFor="res-logo" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                URL da Logomarca (Link da Foto)
              </label>
              <div className="relative">
                <ImageIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-logo"
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  placeholder="Ex: https://links.com/sua-imagem.jpg"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* Cover Image URL */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="res-cover" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                URL da Foto de Capa
              </label>
              <div className="relative">
                <ImageIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-cover"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="Ex: https://links.com/foto-de-capa.jpg"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="res-address" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Endereço Físico Completo *
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  id="res-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: Av. Paulista, 1000 - São Paulo, SP"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors"
                />
              </div>
            </div>

            {/* Short description */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="res-description" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Descrição Curta / Slogan
              </label>
              <textarea
                id="res-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva o estilo gastronômico do seu restaurante em poucas palavras..."
                className="w-full p-4 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors resize-none"
              />
            </div>

          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-50 flex items-center justify-end gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-6 py-3 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-xl text-sm transition-colors cursor-pointer shadow-md shadow-brand-orange-500/10"
              id="submit-restaurant"
            >
              <Save size={18} />
              Salvar Alterações
            </button>
          </div>

        </form>

      </div>
    </AdminLayout>
  );
}
