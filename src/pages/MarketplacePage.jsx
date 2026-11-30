import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/common/ProductCard';
import { useCart } from '../context/CartContext';

export default function MarketplacePage({ navigate, onSelectProduct }) {
  const { totalItemsCount, grandTotal } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('pop'); // pop, price_asc, price_desc, cal_asc, protein_desc
  const [activeFilters, setActiveFilters] = useState({
    vegOnly: true,
    glutenFree: false,
    under150: false
  });

  const SUGGESTION_TAGS = [
    "Millet cakes",
    "Moong dal chilla",
    "Smoothies",
    "Quinoa bowl",
    "Sandwich"
  ];

  // Filtering and sorting logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Active filters
    if (activeFilters.vegOnly) {
      result = result.filter(p => p.isVeg);
    }
    if (activeFilters.glutenFree) {
      result = result.filter(p => p.tags?.includes('Gluten-Free'));
    }
    if (activeFilters.under150) {
      result = result.filter(p => p.price < 150);
    }

    // Sorting
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'cal_asc') {
      result.sort((a, b) => a.calories - b.calories);
    } else if (sortBy === 'protein_desc') {
      result.sort((a, b) => b.protein - a.protein);
    } else {
      // Default: Popularity (rating * reviews)
      result.sort((a, b) => (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount));
    }

    return result;
  }, [searchQuery, selectedCategory, activeFilters, sortBy]);

  const toggleFilter = (filterKey) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const clearAllFilters = () => {
    setActiveFilters({
      vegOnly: false,
      glutenFree: false,
      under150: false
    });
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('pop');
  };

  return (
    <div className="flex flex-col w-full pb-32 max-w-6xl mx-auto">
      {/* Search & Suggestions Strip */}
      <section className="px-margin pt-3 flex flex-col gap-2">
        <div className="relative flex items-center w-full max-w-xl mx-auto">
          <span className="material-symbols-outlined absolute left-4 text-on-surface-variant text-[22px] pointer-events-none">
            search
          </span>
          <input 
            className="w-full h-12 pl-12 pr-11 bg-surface-container-low text-on-surface font-body-md text-sm rounded-full shadow-sm placeholder:text-on-surface-variant/70 focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container/30 transition-all border border-surface-container" 
            placeholder="Search wholesome bowls, millet cakes, chillas..." 
            type="search" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery ? (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 w-7 h-7 rounded-full flex items-center justify-center text-outline hover:text-on-surface"
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          ) : (
            <button 
              aria-label="Filter" 
              onClick={() => toggleFilter('under150')}
              className={`absolute right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-transform active:scale-95 ${
                activeFilters.under150 ? 'bg-tertiary text-on-tertiary' : 'bg-primary-container text-on-primary'
              }`} 
              type="button"
              title="Quick Filter <₹150"
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
            </button>
          )}
        </div>

        {/* Micro Suggestions Pills */}
        <div className="flex items-center gap-space-xs overflow-x-auto no-scrollbar py-0.5 px-margin max-w-xl mx-auto w-full">
          <span className="flex items-center gap-1 font-label-sm text-xs text-on-surface-variant shrink-0 pr-1 font-semibold">
            <span className="material-symbols-outlined text-[15px] text-tertiary">trending_up</span>
            Popular:
          </span>
          {SUGGESTION_TAGS.map((tag, idx) => (
            <button 
              key={idx}
              onClick={() => setSearchQuery(tag)}
              className="shrink-0 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-xs hover:bg-primary-container hover:text-on-primary transition-colors flex items-center gap-1 border border-surface-container" 
              type="button"
            >
              <span>{tag}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Horizontal Scrollable Category Filter */}
      <section className="mt-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-margin">
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat;
            return (
              <button 
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full font-label-md text-xs font-bold transition-all shadow-sm ${
                  isSelected 
                    ? 'bg-primary-container text-on-primary' 
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface border border-surface-container'
                }`} 
                type="button"
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter & Sorting Bar with Active Tags */}
      <section className="mt-4 px-margin flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3 bg-surface-container-low/70 p-2.5 rounded-2xl border border-surface-container">
          {/* Sort Selector Dropdown */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[18px] text-primary-container shrink-0">sort</span>
            <label className="text-xs text-on-surface-variant font-medium hidden sm:inline" htmlFor="sort-select">
              Sort By:
            </label>
            <select 
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface-container-lowest text-on-surface font-label-md text-xs font-bold rounded-lg px-2.5 py-1 border border-surface-container focus:outline-none cursor-pointer"
            >
              <option value="pop">Popularity</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="cal_asc">Calories: Lowest</option>
              <option value="protein_desc">High Protein</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-on-surface-variant font-label-sm text-xs shrink-0 font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary-container inline-block animate-pulse"></span>
            <span>{filteredProducts.length} Nutritious Meals</span>
          </div>
        </div>

        {/* Active Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
          {/* Active Tag 1: Vegetarian */}
          <button 
            onClick={() => toggleFilter('vegOnly')}
            className={`inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1 rounded-full font-label-sm text-xs shrink-0 transition-colors ${
              activeFilters.vegOnly 
                ? 'bg-primary-container/15 text-primary-container font-bold border border-primary-container/30' 
                : 'bg-surface-container text-outline line-through'
            }`} 
            type="button"
          >
            <span className="w-2 h-2 rounded-full bg-primary-container"></span>
            <span>Vegetarian Only</span>
            <span className="material-symbols-outlined text-[14px]">
              {activeFilters.vegOnly ? 'close' : 'add'}
            </span>
          </button>

          {/* Active Tag 2: Gluten-Free */}
          <button 
            onClick={() => toggleFilter('glutenFree')}
            className={`inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1 rounded-full font-label-sm text-xs shrink-0 transition-colors ${
              activeFilters.glutenFree 
                ? 'bg-primary-container/15 text-primary-container font-bold border border-primary-container/30' 
                : 'bg-surface-container text-outline hover:text-on-surface'
            }`} 
            type="button"
          >
            <span className="material-symbols-outlined text-[14px]">eco</span>
            <span>Gluten-Free</span>
            <span className="material-symbols-outlined text-[14px]">
              {activeFilters.glutenFree ? 'close' : 'add'}
            </span>
          </button>

          {/* Active Tag 3: Under ₹150 */}
          <button 
            onClick={() => toggleFilter('under150')}
            className={`inline-flex items-center gap-1.5 pl-2.5 pr-2 py-1 rounded-full font-label-sm text-xs shrink-0 transition-colors ${
              activeFilters.under150 
                ? 'bg-tertiary-fixed text-on-tertiary-fixed font-bold border border-tertiary' 
                : 'bg-surface-container text-outline hover:text-on-surface'
            }`} 
            type="button"
          >
            <span className="material-symbols-outlined text-[14px]">savings</span>
            <span>Under ₹150</span>
            <span className="material-symbols-outlined text-[14px]">
              {activeFilters.under150 ? 'close' : 'add'}
            </span>
          </button>

          <button 
            onClick={clearAllFilters}
            className="text-on-surface-variant font-label-sm text-xs underline shrink-0 px-2 hover:text-primary" 
            type="button"
          >
            Clear all
          </button>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="mt-5 px-margin">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center bg-surface-container-lowest rounded-3xl border border-surface-container my-4">
            <span className="material-symbols-outlined text-5xl text-outline mb-2">restaurant_menu</span>
            <h3 className="font-title-md font-bold text-on-surface text-lg">No matching healthy dishes found</h3>
            <p className="text-sm text-on-surface-variant mt-1 max-w-md mx-auto">
              We couldn't find any dishes matching "{searchQuery}" under the selected filters.
            </p>
            <button 
              onClick={clearAllFilters}
              className="mt-4 px-5 py-2 rounded-full bg-primary-container text-on-primary text-xs font-bold shadow-md hover:bg-primary transition-all"
            >
              View Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Sticky Floating Cart Preview Bar */}
      {totalItemsCount > 0 && (
        <aside className="fixed bottom-16 left-0 right-0 z-40 px-margin pointer-events-none pb-2">
          <div className="max-w-md mx-auto pointer-events-auto bg-primary-container text-on-primary rounded-2xl shadow-[0_12px_32px_rgba(0,101,44,0.38)] px-4 py-3 flex items-center justify-between gap-3 transform transition-all duration-300 animate-in slide-in-from-bottom-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-on-primary/15 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px] text-on-primary">shopping_bag</span>
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-title-sm text-sm font-bold truncate">
                    {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} in Cart
                  </span>
                  <span className="w-1 h-1 rounded-full bg-on-primary/60"></span>
                  <span className="font-title-sm text-sm font-extrabold">₹{grandTotal}</span>
                </div>
                <span className="font-label-sm text-[11px] text-on-primary-container flex items-center gap-1 truncate font-medium">
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  <span>25 mins express to campus</span>
                </span>
              </div>
            </div>
            <button 
              onClick={() => navigate('cart')}
              className="shrink-0 px-4 py-2 rounded-full bg-surface-container-lowest text-primary-container font-label-md text-xs font-extrabold shadow-sm active:scale-95 transition-transform flex items-center gap-1"
              type="button"
            >
              <span>View Cart</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
