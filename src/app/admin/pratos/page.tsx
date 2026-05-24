'use client';

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Image as ImageIcon,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { getDishes, saveDishes, Dish, getRestaurant } from '@/data/mockData';
import AdminLayout from '@/components/AdminLayout';

/**
 * Admin view for managing restaurant dishes.
 * Features inline status toggling, deletion, filtering, and a modal form for addition/modification.
 */
export default function AdminDishesManagement() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [restaurantSlug, setRestaurantSlug] = useState('burger-house');
  
  // Modal & form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formCategory, setFormCategory] = useState('Burgers');
  const [formActive, setFormActive] = useState(true);
  const [formFeatured, setFormFeatured] = useState(false);
  
  // Alerts and notices
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    setDishes(getDishes());
    setRestaurantSlug(getRestaurant().slug);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleOpenNewModal = () => {
    setEditingDish(null);
    setFormName('');
    setFormDesc('');
    setFormPrice('');
    setFormImage('');
    setFormCategory('Burgers');
    setFormActive(true);
    setFormFeatured(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (dish: Dish) => {
    setEditingDish(dish);
    setFormName(dish.name);
    setFormDesc(dish.description);
    setFormPrice(dish.price.toString());
    setFormImage(dish.image);
    setFormCategory(dish.category);
    setFormActive(dish.active);
    setFormFeatured(dish.featured);
    setIsModalOpen(true);
  };

  const handleDeleteDish = (id: string) => {
    if (confirm('Tem certeza que deseja remover este prato?')) {
      const updated = dishes.filter(d => d.id !== id);
      setDishes(updated);
      saveDishes(updated);
      showToast('Prato removido com sucesso!');
    }
  };

  const handleToggleActive = (id: string) => {
    const updated = dishes.map(d => {
      if (d.id === id) {
        const newStatus = !d.active;
        showToast(`Prato ${newStatus ? 'ativado' : 'inativado'} com sucesso!`);
        return { ...d, active: newStatus };
      }
      return d;
    });
    setDishes(updated);
    saveDishes(updated);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formName.trim() || !formPrice.trim() || !formCategory.trim()) {
      alert('Nome, Preço e Categoria são obrigatórios.');
      return;
    }

    const priceNum = parseFloat(formPrice.replace(',', '.'));
    if (isNaN(priceNum) || priceNum <= 0) {
      alert('Por favor, digite um preço válido maior do que zero.');
      return;
    }

    let updatedDishes: Dish[] = [];
    const imagePlaceholder = formImage.trim() || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80';

    if (editingDish) {
      // Edit mode
      updatedDishes = dishes.map(d => {
        if (d.id === editingDish.id) {
          return {
            ...d,
            name: formName,
            description: formDesc,
            price: priceNum,
            image: imagePlaceholder,
            category: formCategory,
            active: formActive,
            featured: formFeatured
          };
        }
        return d;
      });
      showToast('Prato editado com sucesso!');
    } else {
      // Create mode
      const newDish: Dish = {
        id: `dish-${Date.now()}`,
        name: formName,
        description: formDesc,
        price: priceNum,
        image: imagePlaceholder,
        category: formCategory,
        active: formActive,
        featured: formFeatured
      };
      updatedDishes = [...dishes, newDish];
      showToast('Prato criado com sucesso!');
    }

    setDishes(updatedDishes);
    saveDishes(updatedDishes);
    setIsModalOpen(false);
  };

  // Filtered dishes for rendering list
  const filteredDishes = dishes.filter(dish => {
    if (searchQuery.trim() === '') return true;
    const query = searchQuery.toLowerCase();
    return (
      dish.name.toLowerCase().includes(query) ||
      dish.category.toLowerCase().includes(query) ||
      dish.description.toLowerCase().includes(query)
    );
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-extrabold text-slate-800 text-xl">
              Gerenciamento de Pratos
            </h3>
            <p className="text-slate-400 text-xs">
              Cadastre novos itens, altere preços e ative/desative pratos no cardápio digital.
            </p>
          </div>
          <button
            onClick={handleOpenNewModal}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-brand-orange-500 hover:bg-brand-orange-600 text-white font-bold rounded-xl text-sm transition-colors shadow-md shadow-brand-orange-500/10 cursor-pointer self-start sm:self-auto"
            id="btn-new-dish"
          >
            <Plus size={18} />
            Novo Prato
          </button>
        </div>

        {/* Saved Alert Toast */}
        {toastMsg && (
          <div className="flex items-center gap-2 p-4 rounded-2xl bg-brand-green-50 border border-brand-green-100 text-brand-green-700 text-sm font-semibold animate-pulse shadow-sm">
            <CheckCircle size={18} />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Filter controls */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="relative flex-grow max-w-md w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar por prato ou categoria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm border border-slate-200 focus:outline-none focus:border-brand-orange-500 focus:ring-1 focus:ring-brand-orange-500 transition-colors bg-slate-50/50"
            />
          </div>
        </div>

        {/* Dishes List Table layout (Responsive) */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Foto / Nome</th>
                  <th className="px-6 py-4">Categoria</th>
                  <th className="px-6 py-4 text-right">Preço</th>
                  <th className="px-6 py-4 text-center">Destaque</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700 font-medium">
                {filteredDishes.length > 0 ? (
                  filteredDishes.map((dish) => (
                    <tr key={dish.id} className="hover:bg-slate-50/30 transition-colors">
                      {/* Photo + Name */}
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img 
                          src={dish.image} 
                          alt={dish.name} 
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-800 block truncate max-w-[180px]">
                            {dish.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-medium line-clamp-1 max-w-[200px]">
                            {dish.description}
                          </span>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-slate-100 text-slate-600">
                          {dish.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 text-right font-display font-extrabold text-slate-800">
                        {dish.promoPrice !== undefined ? (
                          <div className="flex flex-col items-end">
                            <span className="text-brand-orange-500">R$ {dish.promoPrice.toFixed(2).replace('.', ',')}</span>
                            <span className="text-[10px] text-slate-400 line-through font-normal">R$ {dish.price.toFixed(2).replace('.', ',')}</span>
                          </div>
                        ) : (
                          <span>R$ {dish.price.toFixed(2).replace('.', ',')}</span>
                        )}
                      </td>

                      {/* Featured */}
                      <td className="px-6 py-4 text-center">
                        {dish.featured ? (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-brand-orange-600 bg-brand-orange-50 px-2 py-0.5 rounded uppercase">
                            <Sparkles size={10} className="fill-current" />
                            Destaque
                          </span>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => handleToggleActive(dish.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                            dish.active
                              ? 'bg-brand-green-50 text-brand-green-600 border-brand-green-200'
                              : 'bg-slate-100 text-slate-400 border-slate-200'
                          }`}
                          title={dish.active ? 'Clique para desativar' : 'Clique para ativar'}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${dish.active ? 'bg-brand-green-500' : 'bg-slate-400'}`} />
                          {dish.active ? 'Ativo' : 'Inativo'}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEditModal(dish)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-brand-orange-500 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="Editar prato"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteDish(dish.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Remover prato"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                      <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center mx-auto mb-3">
                        <AlertCircle size={20} />
                      </div>
                      <span className="font-semibold block text-slate-500 text-sm">Nenhum prato encontrado</span>
                      <span className="text-xs">Cadastre seu primeiro prato ou limpe o filtro de busca.</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Creation / Edition Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay backdrop */}
          <div 
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Content container */}
          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-100 shadow-2xl p-6 md:p-8 z-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl border border-slate-100 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <h4 className="font-display font-extrabold text-slate-800 text-lg sm:text-xl mb-1">
              {editingDish ? 'Editar Prato' : 'Novo Prato'}
            </h4>
            <p className="text-slate-400 text-xs mb-6">
              Insira as informações do prato que ficarão visíveis no cardápio digital do cliente.
            </p>

            <form onSubmit={handleSaveSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  Nome do Prato *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ex: Cheeseburger Bacon"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors"
                />
              </div>

              {/* Category & Price Grid */}
              <div className="grid grid-cols-2 gap-4">
                {/* Category Selection */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                    Categoria *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 bg-white font-semibold text-slate-600 transition-colors cursor-pointer"
                  >
                    <option value="Burgers">Burgers</option>
                    <option value="Portions">Porções</option>
                    <option value="Combos">Combos</option>
                    <option value="Beverages">Bebidas</option>
                    <option value="Desserts">Sobremesas</option>
                  </select>
                </div>

                {/* Price */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                    Preço (R$) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="Ex: 29,90"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors"
                  />
                </div>
              </div>

              {/* Photo Image URL */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  URL da Imagem / Foto
                </label>
                <div className="relative">
                  <ImageIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="Ex: https://links.com/imagem-prato.jpg"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors"
                  />
                </div>
                <p className="text-[9px] text-slate-400 mt-0.5">Caso deixe em branco, usaremos um placeholder de comida delicioso.</p>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  Descrição Curta
                </label>
                <textarea
                  rows={2.5}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Ex: Pão brioche selado na manteiga, blend especial 150g, bacon crocante..."
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-orange-500 transition-colors resize-none"
                />
              </div>

              {/* Feature/Active checkboxes */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                {/* Active Check */}
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formActive}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-slate-200 accent-brand-orange-500 cursor-pointer"
                  />
                  <span>Prato Ativo (Fica visível no cardápio)</span>
                </label>

                {/* Featured Check */}
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formFeatured}
                    onChange={(e) => setFormFeatured(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-slate-200 accent-brand-orange-500 cursor-pointer"
                  />
                  <span>Destacar Prato (Aparece no topo com selo)</span>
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
                  Salvar Prato
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
