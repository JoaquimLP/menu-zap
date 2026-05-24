/**
 * @fileoverview Mock data and persistence helper functions for MenuZap MVP.
 * All functions are typed and documented.
 */

export interface Restaurant {
  id: string;
  name: string;
  phone: string;
  address: string;
  logo: string;
  slug: string;
  coverImage: string;
  description: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  promoPrice?: number;
  image: string;
  active: boolean;
  featured: boolean;
  category: string;
}

export interface Promotion {
  id: string;
  dishId: string;
  promoPrice: number;
  offerPhrase: string;
  validUntil: string;
  active: boolean;
}

export interface Stats {
  views: number;
  dishViews: Record<string, number>;
  whatsappClicks: number;
  shareClicks: number;
}

const DEFAULT_RESTAURANT: Restaurant = {
  id: 'burger-house-id',
  name: 'Burger House',
  phone: '5511999999999',
  address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
  logo: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=150&h=150&fit=crop&q=80',
  slug: 'burger-house',
  coverImage: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?w=1200&h=400&fit=crop&q=80',
  description: 'The best homemade burgers in town with premium ingredients and special sauces.',
};

const DEFAULT_DISHES: Dish[] = [
  {
    id: 'dish-1',
    name: 'Burger Clássico',
    description: '180g beef patty, cheddar cheese, lettuce, tomato, pickles and house sauce in a brioche bun.',
    price: 32.90,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80',
    active: true,
    featured: true,
    category: 'Burgers',
  },
  {
    id: 'dish-2',
    name: 'Burger Bacon',
    description: '180g beef patty, double cheddar, crispy bacon, caramelized onion and barbecue sauce.',
    price: 38.90,
    promoPrice: 34.90,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop&q=80',
    active: true,
    featured: true,
    category: 'Burgers',
  },
  {
    id: 'dish-3',
    name: 'Batata Cheddar',
    description: 'Crispy French fries topped with creamy melted cheddar cheese and crispy bacon bits.',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop&q=80',
    active: true,
    featured: false,
    category: 'Portions',
  },
  {
    id: 'dish-4',
    name: 'Combo Família',
    description: '2 Burgers Clássicos, 2 French fries and a 2L soda bottle.',
    price: 89.90,
    promoPrice: 79.90,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop&q=80',
    active: true,
    featured: true,
    category: 'Combos',
  },
  {
    id: 'dish-5',
    name: 'Milkshake Chocolate',
    description: 'Creamy milk chocolate shake made with premium ice cream and chocolate syrup sauce.',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop&q=80',
    active: true,
    featured: false,
    category: 'Beverages',
  },
];

const DEFAULT_PROMOTIONS: Promotion[] = [
  {
    id: 'promo-1',
    dishId: 'dish-2',
    promoPrice: 34.90,
    offerPhrase: 'Terça do Bacon! Ganhe desconto no campeão de vendas.',
    validUntil: '2026-12-31',
    active: true,
  },
  {
    id: 'promo-2',
    dishId: 'dish-4',
    promoPrice: 79.90,
    offerPhrase: 'Final de semana em Família! O melhor combo com preço especial.',
    validUntil: '2026-12-31',
    active: true,
  },
];

const DEFAULT_STATS: Stats = {
  views: 1420,
  dishViews: {
    'dish-1': 542,
    'dish-2': 789,
    'dish-3': 210,
    'dish-4': 415,
    'dish-5': 180,
  },
  whatsappClicks: 284,
  shareClicks: 94,
};

/**
 * Gets the current active restaurant data.
 * @returns {Restaurant} The current restaurant data.
 */
export function getRestaurant(): Restaurant {
  if (typeof window === 'undefined') return DEFAULT_RESTAURANT;
  const data = localStorage.getItem('menuzap_restaurant');
  if (!data) {
    localStorage.setItem('menuzap_restaurant', JSON.stringify(DEFAULT_RESTAURANT));
    return DEFAULT_RESTAURANT;
  }
  return JSON.parse(data);
}

/**
 * Saves the restaurant data.
 * @param {Restaurant} restaurant The restaurant data to save.
 */
export function saveRestaurant(restaurant: Restaurant): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('menuzap_restaurant', JSON.stringify(restaurant));
}

/**
 * Gets the list of all dishes.
 * @returns {Dish[]} List of dishes.
 */
export function getDishes(): Dish[] {
  if (typeof window === 'undefined') return DEFAULT_DISHES;
  const data = localStorage.getItem('menuzap_dishes');
  if (!data) {
    localStorage.setItem('menuzap_dishes', JSON.stringify(DEFAULT_DISHES));
    return DEFAULT_DISHES;
  }
  // Sync dish list with active promotions to update prices dynamically
  const dishes: Dish[] = JSON.parse(data);
  const promos = getPromotions().filter(p => p.active);
  return dishes.map(dish => {
    const promo = promos.find(p => p.dishId === dish.id);
    return {
      ...dish,
      promoPrice: promo ? promo.promoPrice : undefined,
    };
  });
}

/**
 * Saves the list of dishes.
 * @param {Dish[]} dishes List of dishes to save.
 */
export function saveDishes(dishes: Dish[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('menuzap_dishes', JSON.stringify(dishes));
}

/**
 * Gets the list of promotions.
 * @returns {Promotion[]} List of promotions.
 */
export function getPromotions(): Promotion[] {
  if (typeof window === 'undefined') return DEFAULT_PROMOTIONS;
  const data = localStorage.getItem('menuzap_promotions');
  if (!data) {
    localStorage.setItem('menuzap_promotions', JSON.stringify(DEFAULT_PROMOTIONS));
    return DEFAULT_PROMOTIONS;
  }
  return JSON.parse(data);
}

/**
 * Saves the list of promotions.
 * @param {Promotion[]} promotions List of promotions to save.
 */
export function savePromotions(promotions: Promotion[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('menuzap_promotions', JSON.stringify(promotions));
}

/**
 * Gets administrative metrics statistics.
 * @returns {Stats} Current dashboard stats.
 */
export function getStats(): Stats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  const data = localStorage.getItem('menuzap_stats');
  if (!data) {
    localStorage.setItem('menuzap_stats', JSON.stringify(DEFAULT_STATS));
    return DEFAULT_STATS;
  }
  return JSON.parse(data);
}

/**
 * Increments general access views for the restaurant.
 */
export function incrementViews(): void {
  if (typeof window === 'undefined') return;
  const stats = getStats();
  stats.views += 1;
  localStorage.setItem('menuzap_stats', JSON.stringify(stats));
}

/**
 * Increments view count for a specific dish.
 * @param {string} dishId The ID of the dish viewed.
 */
export function incrementDishViews(dishId: string): void {
  if (typeof window === 'undefined') return;
  const stats = getStats();
  stats.dishViews[dishId] = (stats.dishViews[dishId] || 0) + 1;
  localStorage.setItem('menuzap_stats', JSON.stringify(stats));
}

/**
 * Increments whatsapp click counter.
 */
export function incrementWhatsappClicks(): void {
  if (typeof window === 'undefined') return;
  const stats = getStats();
  stats.whatsappClicks += 1;
  localStorage.setItem('menuzap_stats', JSON.stringify(stats));
}

/**
 * Increments share action click counter.
 */
export function incrementShareClicks(): void {
  if (typeof window === 'undefined') return;
  const stats = getStats();
  stats.shareClicks += 1;
  localStorage.setItem('menuzap_stats', JSON.stringify(stats));
}
