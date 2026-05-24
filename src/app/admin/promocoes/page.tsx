'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Calendar, 
  Tag, 
  Sparkles, 
  AlertCircle, 
  CheckCircle, 
  X,
  TrendingDown
} from 'lucide-react';
import { getPromotions, savePromotions, getDishes, saveDishes, Promotion, Dish } from '@/data/mockData';
import AdminLayout from '@/components/AdminLayout';

/**
 * Admin view for managing special promotions.
 * Connects promotions to dishes, dynamically showcasing discounts, validity, and campaign status.
 */
export default function AdminPromotionsManagement() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal & form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promotion | null>(null);
  const [formDishId, setFormDishId] = useState('');
  const [formPromoPrice, setFormPromoPrice] = useState('');
  const [formOfferPhrase, setFormOfferPhrase] = useState('');
  const [formValidUntil, setFormValidUntil] = useState('');
  const [formActive, setFormActive] = useState(true);

  // Alerts
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const loadedPromotions = getPromotions();
    const loadedDishes = getDishes();
    setPromotions(loadedPromotions);
    setDishes(loadedDishes);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleOpenNewModal = () => {
    if (dishes.length === 0) {
      alert('Você precisa cadastrar pratos antes de criar uma promoção.');
      return;
    }
    setEditingPromo(null);
    setFormDishId(dishes[0]?.id || '');
    setFormPromoPrice('');
    setFormOfferPhrase('');
    setFormValidUntil(new Date().toISOString().split('T')[0]); // Default to today
    setFormActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (promo: Promotion) => {
    setEditingPromo(promo);
    setFormDishId(promo.dishId);
    setFormPromoPrice(promo.promoPrice.toString());
    setFormOfferPhrase(promo.offerPhrase);
    setFormValidUntil(promo.validUntil);
    setFormActive(promo.active);
    setIsModalOpen(true);
  };

  const handleDeletePromo = (id: string) => {
    if (confirm('Tem certeza que deseja remover esta promoção?')) {
      const updated = promotions.filter(p => p.id !== id);
      setPromotions(updated);
      savePromotions(updated);
      
      // Update linked dish to clear the promoPrice in localStorage
      syncDishPromoPrices(updated);
      showToast('Promoção removida com sucesso!');
    }
  };

  const handleToggleActive = (id: string) => {
    const updated = promotions.map(p => {
      if (p.id === id) {
        const newStatus = !p.active;
        showToast(`Promoção ${newStatus ? 'ativada' : 'inativada'} com sucesso!`);
        return { ...p, active: newStatus };
      }
      return p;
    });
    setPromotions(updated);
    savePromotions(updated);
    
    // Update linked dishes
    syncDishPromoPrices(updated);
  };

  // Keep dish database aligned with promotion states
  const syncDishPromoPrices = (activePromotions: Promotion[]) => {
    const freshDishes = getDishes();
    const syncedDishes = freshDishes.map(dish => {
      const activePromo = activePromotions.find(p => p.dishId === dish.id && p.active);
      return {
        ...dish,
        promoPrice: activePromo ? activePromo.promoPrice : undefined,
      };
    });
    saveDishes(syncedDishes);
    setDishes(syncedDishes);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formDishId || !formPromoPrice.trim() || !formOfferPhrase.trim() || !formValidUntil) {
      alert('Todos os campos marcados com asterisco (*) são obrigatórios.');
      return;
    }

    const priceNum = parseFloat(formPromoPrice.replace(',', '.'));
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Por favor, digite um preço promocional válido.');
      return;
    }

    // Verify if promo price is lower than regular price
    const associatedDish = dishes.find(d => d.id === formDishId);
    if (associatedDish && priceNum >= associatedDish.price) {
      alert(`O preço promocional (R$ ${priceNum}) deve ser menor que o preço original do prato (R$ ${associatedDish.price}).`);
      return;
    }

    let updatedPromos: Promotion[] = [];

    if (editingPromo) {
      // Edit
      updatedPromos = promotions.map(p => {
        if (p.id === editingPromo.id) {
          return {
            ...p,
            dishId: formDishId,
            promoPrice: priceNum,
            offerPhrase: formOfferPhrase,
            validUntil: formValidUntil,
            active: formActive,
          };
        }
        return p;
      });
      showToast('Promoção atualizada!');
    } else {
      // Check duplicate promotion for the same dish
      const hasPromo = promotions.some(p => p.dishId === formDishId && p.active);
      if (hasPromo) {
        alert('Este prato já possui uma promoção ativa. Desative ou edite a anterior.');
        return;
      }

      // Create
      const newPromo: Promotion = {
        id: `promo-${Date.now()}`,
        dishId: formDishId,
        promoPrice: priceNum,
        offerPhrase: formOfferPhrase,
        validUntil: formValidUntil,
        active: formActive,
      };
      updatedPromos = [...promotions, newPromo];
      showToast('Promoção criada com sucesso!');
    }

    setPromotions(updatedPromos);
    savePromotions(updatedPromos);
    syncDishPromoPrices(updatedPromos);
    setIsModalOpen(false);
  };

  // Filter list
  const filteredPromos = promotions.filter(promo => {
    const dishName = dishes.find(d => d.id === promo.dishId)?.name || '';
    if (searchQuery.trim() === '') return true;
    const query = searchQuery.toLowerCase();
    return (
      dishName.toLowerCase().includes(query) ||
      promo.offerPhrase.toLowerCase().includes(query)
    );
  });

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return dateString;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        
        {/* Header Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-xl">
              Configuração de Promoções
            </h3>
            <p className="text-slate-400 text-xs">
              Vincule descontos especiais e frases chamativas aos pratos do seu cardápio digital.
            </p>
          </div>
          <button
            onClick={handleOpenNewModal}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-xl text-sm transition-colors shadow-md shadow-brand-orange-500/10 cursor-pointer self-start sm:self-auto"
            id="btn-new-promo"
          >
            <Plus size={18} />
            Nova Promoção
          </button>
        </div>

        {/* Action toast */}
        {toastMsg && (
          <div className="flex items-center gap-2 p-4 rounded-2xl bg-brand-green-50 border border-brand-green-100 text-brand-green-700 text-sm font-semibold animate-pulse shadow-sm">
            <CheckCircle size={18} />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Filter Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="relative flex-grow max-w-md w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar por prato ou frase de oferta..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm border border-slate-200 focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors bg-slate-50/50"
            />
          </div>
        </div>

        {/* Promotions list layout */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Prato Vinculado</th>
                  <th className="px-6 py-4">Oferta / Frase</th>
                  <th className="px-6 py-4 text-right">Desconto Aplicado</th>
                  <th className="px-6 py-4 text-center">Validade</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700 font-medium">
                {filteredPromos.length > 0 ? (
                  filteredPromos.map((promo) => {
                    const dish = dishes.find(d => d.id === promo.dishId);
                    const originalPrice = dish?.price || 0;
                    const discount = originalPrice > 0 
                      ? originalPrice - promo.promoPrice 
                      : 0;
                    const discountPercent = originalPrice > 0 
                      ? ((discount / originalPrice) * 100).toFixed(0) 
                      : '0';

                    return (
                      <tr key={promo.id} className="hover:bg-slate-50/30 transition-colors">
                        {/* Linked Dish */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {dish?.image && (
                              <img 
                                src={dish.image} 
                                alt={dish.name} 
                                className="w-10 h-10 rounded-lg object-cover bg-slate-50"
                              />
                            )}
                            <div>
                              <span className="font-semibold text-slate-800 block truncate max-w-[150px]">
                                {dish?.name || 'Prato não encontrado'}
                              </span>
                              <span className="text-[10px] text-slate-400 font-normal">
                                Valor Original: R$ {originalPrice.toFixed(2).replace('.', ',')}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Offer Phrase */}
                        <td className="px-6 py-4 max-w-xs">
                          <span className="font-semibold text-brand-orange-600 block line-clamp-1">
                            {promo.offerPhrase}
                          </span>
                        </td>

                        {/* Discount */}
                        <td className="px-6 py-4 text-right">
                          <div className="flex flex-col items-end">
                            <span className="font-display font-extrabold text-slate-800">
                              R$ {promo.promoPrice.toFixed(2).replace('.', ',')}
                            </span>
                            <span className="text-[10px] text-brand-green-600 bg-brand-green-50 px-1.5 py-0.5 rounded font-bold mt-0.5 flex items-center gap-0.5">
                              <TrendingDown size={10} />
                              -{discountPercent}% (Economiza R$ {discount.toFixed(2).replace('.', ',')})
                            </span>
                          </div>
                        </td>

                        {/* Validity */}
                        <td className="px-6 py-4 text-center text-xs font-semibold text-slate-500">
                          <div className="inline-flex items-center gap-1">
                            <Calendar size={12} className="text-slate-400" />
                            {formatDate(promo.validUntil)}
                          </div>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleToggleActive(promo.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                              promo.active
                                ? 'bg-brand-green-50 text-brand-green-600 border-brand-green-200'
                                : 'bg-slate-100 text-slate-400 border-slate-200'
                            }`}
                            title={promo.active ? 'Clique para desativar' : 'Clique para ativar'}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${promo.active ? 'bg-brand-green-500' : 'bg-slate-400'}`} />
                            {promo.active ? 'Ativo' : 'Inativo'}
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditModal(promo)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-brand-orange-500 hover:bg-slate-100 transition-colors cursor-pointer"
                              title="Editar promoção"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeletePromo(promo.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Remover promoção"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center mx-auto mb-3">
                        <Tag size={20} />
                      </div>
                      <span className="font-semibold block text-slate-500 text-sm">Nenhuma promoção configurada</span>
                      <span className="text-xs">Clique em "Nova Promoção" para vincular descontos especiais.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 md:p-8 z-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl border border-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <h4 className="font-display font-extrabold text-slate-800 text-lg sm:text-xl mb-1">
              {editingPromo ? 'Editar Promoção' : 'Criar Nova Promoção'}
            </h4>
            <p className="text-slate-400 text-xs mb-6">
              Associe descontos a pratos cadastrados e defina mensagens persuasivas de marketing.
            </p>

            <form onSubmit={handleSaveSubmit} className="space-y-4">
              {/* Linked Dish Selector */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  Prato da Oferta *
                </label>
                <select
                  value={formDishId}
                  disabled={editingPromo !== null}
                  onChange={(e) => setFormDishId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 bg-white font-semibold text-slate-600 transition-colors cursor-pointer disabled:bg-slate-50 disabled:text-slate-400"
                >
                  {dishes.map((dish) => (
                    <option key={dish.id} value={dish.id}>
                      {dish.name} (R$ {dish.price.toFixed(2).replace('.', ',')})
                    </option>
                  ))}
                </select>
                {editingPromo && <p className="text-[9px] text-slate-400">O prato vinculado a uma promoção existente não pode ser alterado.</p>}
              </div>

              {/* Promo Price & Validity Date Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Promo Price */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                    Preço Promocional (R$) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formPromoPrice}
                    onChange={(e) => setFormPromoPrice(e.target.value)}
                    placeholder="Ex: 24,90"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors"
                  />
                </div>

                {/* Validity */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                    Data Limite Validade *
                  </label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={formValidUntil}
                      onChange={(e) => setFormValidUntil(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors text-slate-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Offer phrase description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  Frase de Chamada da Oferta *
                </label>
                <textarea
                  rows={2.5}
                  required
                  value={formOfferPhrase}
                  onChange={(e) => setFormOfferPhrase(e.target.value)}
                  placeholder="Ex: Terça-feira em dobro! Compre nosso Bacon Burger com preço promocional exclusivo."
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors resize-none"
                />
              </div>

              {/* Active Toggle Status */}
              <div className="pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formActive}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-slate-200 accent-brand-orange-500 cursor-pointer"
                  />
                  <span>Campanha Ativa (Desconto visível de imediato no cardápio)</span>
                </label>
              </div>

              {/* Modal Actions */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-brand-orange-500 hover:bg-brand-orange-600 text-white text-xs font-bold rounded-xl transition-colors shadow-md shadow-brand-orange-500/10 cursor-pointer"
                >
                  Salvar Promoção
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
