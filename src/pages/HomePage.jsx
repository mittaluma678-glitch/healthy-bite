import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES, DIETARY_FILTERS } from '../data/products';
import ProductCard from '../components/common/ProductCard';

export default function HomePage({ navigate, onSelectProduct }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showMacroDrawer, setShowMacroDrawer] = useState(false);
  const [calorieCap, setCalorieCap] = useState(400);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDietTag, setSelectedDietTag] = useState(null);

  // Filter products based on search, category, diet, and calorie cap
  const filteredProducts = PRODUCTS.filter(product => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      const matchDesc = product.description.toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchDesc) return false;
    }

    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }

    if (showMacroDrawer && product.calories > calorieCap) {
      return false;
    }

    if (selectedDietTag === 'high-protein' && product.protein < 15) return false;
    if (selectedDietTag === 'low-cal' && product.calories > 350) return false;
    if (selectedDietTag === 'gluten-free' && !product.tags?.includes('Gluten-Free')) return false;
    if (selectedDietTag === 'student-saver' && product.price >= 150) return false;
    if (selectedDietTag === 'vegan' && product.dietType !== 'Vegan') return false;

    return true;
  });

  return (
    <div className="flex flex-col w-full pb-24 md:pb-16 max-w-6xl mx-auto">
      {/* Search & Nutrition Toggle Section */}
      <section className="px-margin pt-4">
        <div className="flex items-center gap-space-sm max-w-xl mx-auto">
          <div className="flex-1 flex items-center bg-surface-container-lowest rounded-full px-space-md py-2.5 shadow-sm border border-surface-container">
            <span className="material-symbols-outlined text-[20px] text-primary-container mr-2 shrink-0">search</span>
            <input 
              className="bg-transparent border-0 outline-none w-full font-body-md text-sm text-on-surface placeholder:text-outline shrink min-w-0" 
              placeholder="Search millet bowls, salads, chillas..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-outline hover:text-on-surface p-1"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
            <button 
              aria-label="Voice Search" 
              className="text-outline-variant hover:text-on-surface transition-colors p-1" 
              type="button"
              title="Voice search coming soon"
            >
              <span className="material-symbols-outlined text-[18px]">mic</span>
            </button>
          </div>

          {/* Nutrition Filter Quick Toggle */}
          <button 
            onClick={() => setShowMacroDrawer(!showMacroDrawer)}
            className={`h-11 px-4 rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-all duration-200 border ${
              showMacroDrawer 
                ? 'bg-primary-container text-on-primary border-primary-container' 
                : 'bg-surface-container-low text-primary border-surface-container hover:bg-surface-container'
            }`} 
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">tune</span>
            <span className="font-label-md text-xs font-bold">Macros</span>
          </button>
        </div>

        {/* Collapsible Quick Macro Slider / Bar */}
        {showMacroDrawer && (
          <div className="mt-3 p-4 bg-surface-container-lowest rounded-2xl shadow-sm border border-primary-fixed-dim/40 max-w-xl mx-auto animate-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                Target Calorie Cap:
              </span>
              <span className="font-label-md text-sm font-bold text-primary-container">
                Under {calorieCap} kcal
              </span>
            </div>
            <input 
              className="w-full accent-primary-container h-2 bg-surface-container rounded-lg cursor-pointer" 
              max="650" 
              min="150" 
              step="25" 
              type="range" 
              value={calorieCap}
              onChange={(e) => setCalorieCap(Number(e.target.value))}
            />
            <div className="flex justify-between text-[10px] text-outline mt-1 font-semibold">
              <span>150 kcal (Light snack)</span>
              <span>400 kcal (Standard)</span>
              <span>650 kcal (Power meal)</span>
            </div>
          </div>
        )}
      </section>

      {/* Hero Banner: Warm fresh cream & green card */}
      <section className="px-margin mt-4">
        <div className="relative overflow-hidden bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container rounded-3xl p-6 md:p-10 shadow-sm border border-surface-container">
          {/* Ambient organic shapes */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-fixed-dim/25 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -right-4 -bottom-6 w-40 h-40 bg-tertiary-fixed/30 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col items-start max-w-xl">
            {/* Promo pill */}
            <div className="inline-flex items-center gap-1.5 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full shadow-sm mb-3">
              <span className="material-symbols-outlined text-[15px]">local_activity</span>
              <span className="font-label-sm text-xs tracking-wide">
                25% OFF · Code: <strong>HEALTHY25</strong>
              </span>
            </div>

            <h1 className="font-headline-xl-mobile md:font-headline-xl text-3xl md:text-5xl text-on-surface font-extrabold tracking-tight leading-tight">
              Eat Better.<br />
              <span className="text-primary-container">Live Healthier.</span>
            </h1>

            <p className="font-body-sm md:font-body-md text-sm md:text-base text-on-surface-variant mt-2.5 mb-5 leading-relaxed">
              Ditch hostel oily snacks & processed fast food. Fresh, calorie-conscious meals delivered in 25 mins to your campus gate or office desk.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => navigate('marketplace')}
                className="inline-flex items-center gap-2 bg-primary-container text-on-primary font-label-lg text-sm px-6 py-3 rounded-full shadow-md hover:bg-primary transition-all active:scale-95 font-bold"
              >
                <span>Explore Healthy Meals</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <button 
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-1.5 bg-surface-container-lowest text-on-surface font-label-md text-sm px-5 py-3 rounded-full border border-surface-container hover:bg-surface-container transition-all"
              >
                <span>Why HealthyBite?</span>
              </button>
            </div>
          </div>

          {/* Quick Delivery Badge Floating */}
          <div className="hidden sm:flex absolute bottom-6 right-6 bg-surface-container-lowest/95 backdrop-blur-md rounded-2xl p-3.5 items-center gap-3 shadow-md border border-surface-container">
            <div className="w-10 h-10 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-[24px]">bolt</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-xs text-on-surface-variant font-semibold">Speedy Campus Run</span>
              <span className="font-label-md text-sm text-on-surface font-extrabold mt-0.5">25 Mins Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Scrollable Category Pills */}
      <section className="flex flex-col space-y-2 mt-6">
        <div className="px-margin flex items-center justify-between">
          <span className="font-title-sm text-base text-on-surface font-bold tracking-tight">
            Browse Categories
          </span>
          <button 
            onClick={() => navigate('marketplace')}
            className="font-label-sm text-xs text-primary-container font-semibold hover:underline"
          >
            View All ({PRODUCTS.length})
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto px-margin no-scrollbar py-1">
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat;
            return (
              <button 
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full shadow-sm transition-all active:scale-95 text-xs font-bold ${
                  isSelected 
                    ? 'bg-primary-container text-on-primary' 
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container border border-surface-container'
                }`}
                type="button"
              >
                <span className="material-symbols-outlined text-[17px]">
                  {cat === 'All' ? 'grid_view' : cat === 'Millet Bowls' ? 'grain' : cat === 'Healthy Burgers' ? 'lunch_dining' : cat === 'Moong Dal Chilla' ? 'flatware' : cat === 'Sprouts & Salads' ? 'eco' : cat === 'Sandwiches' ? 'bakery_dining' : cat === 'Millet Cakes' ? 'cake' : cat === 'Smoothies & Beverages' ? 'blender' : 'cookie'}
                </span>
                <span className="whitespace-nowrap">{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Health Filter Chips */}
      <section className="px-margin mt-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {DIETARY_FILTERS.map(filter => {
            const isSelected = selectedDietTag === filter.id;
            return (
              <button 
                key={filter.id}
                onClick={() => setSelectedDietTag(isSelected ? null : filter.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label-sm text-xs flex items-center gap-1.5 transition-all shadow-sm border ${
                  isSelected 
                    ? 'bg-primary-container text-on-primary border-primary-container font-bold' 
                    : filter.id === 'student-saver' 
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed border-tertiary-fixed-dim font-bold' 
                    : 'bg-surface-container-low text-on-surface-variant border-surface-container hover:bg-surface-container'
                }`}
                type="button"
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
                {isSelected && <span className="material-symbols-outlined text-[14px]">check</span>}
              </button>
            );
          })}
          {selectedDietTag && (
            <button 
              onClick={() => setSelectedDietTag(null)}
              className="shrink-0 px-2.5 py-1 text-xs text-outline underline hover:text-on-surface"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Featured Healthy Meals Grid */}
      <section className="flex flex-col space-y-3 px-margin mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-title-md text-lg text-on-surface font-bold">
              {selectedCategory === 'All' ? 'Featured Healthy Meals' : selectedCategory}
            </h2>
            <p className="font-body-sm text-xs text-on-surface-variant">
              Macro-balanced, prepared fresh daily by certified cloud chefs
            </p>
          </div>
          <button 
            onClick={() => navigate('marketplace')}
            className="font-label-md text-xs text-primary-container font-bold flex items-center hover:underline"
          >
            See All Catalog
            <span className="material-symbols-outlined text-[16px] ml-0.5">chevron_right</span>
          </button>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-8 text-center bg-surface-container-lowest rounded-2xl border border-surface-container my-4">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
            <p className="font-bold text-on-surface">No meals match your current filter</p>
            <p className="text-xs text-on-surface-variant mt-1">Try relaxing the calorie cap or clearing filters</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSelectedDietTag(null); setSearchQuery(''); }}
              className="mt-3 px-4 py-1.5 rounded-full bg-primary-container text-on-primary text-xs font-bold"
            >
              Reset Filters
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

      {/* Real Student Reviews Snippet */}
      <section className="px-margin mt-8">
        <div className="relative overflow-hidden bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container">
          <div className="flex items-start sm:items-center gap-4">
            <div className="relative shrink-0">
              <img 
                alt="Ananya S." 
                className="w-14 h-14 rounded-full object-cover border-2 border-primary-container/20" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNiQBHkI8L5pz1WwBOkxe5RCqsKylGVnO6uUJmF2hhKeQyZqNeLWKCCoul-mg--b51NNkR_3h-LhBxvn8MvaZ2Td6I2PdFMP45fn3akuwMycHhi4rj1NtEqvBies7QSeBYIrIFO6pxw6BGvfGe0zBwojEHmIFj7sZ86ykx-WjtY2JVQrjCUQoubSIGWvIfClrYURD0QQovrV8oYft-MNaWUH-iZTbkpc1AJG1Fo48L"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[12px]">format_quote</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 text-tertiary mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                ))}
                <span className="text-xs font-bold text-on-surface ml-1">5.0</span>
              </div>
              <p className="font-body-sm text-xs md:text-sm text-on-surface italic line-clamp-2 md:line-clamp-none leading-relaxed">
                “Saves me from hostel oily food during exam weeks! The high-protein chilla actually keeps me energetic throughout 4-hour lab sessions without sugar crashes.”
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="font-label-sm text-xs text-on-surface font-bold">Ananya S.</span>
                <span className="font-label-sm text-xs text-outline">· PES University, 3rd Year B.Tech</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Subscriptions Banner */}
      <section className="px-margin mt-5">
        <div className="bg-gradient-to-r from-primary-container via-primary to-[#004e20] text-on-primary rounded-3xl p-5 md:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
          <div className="flex flex-col max-w-lg">
            <span className="font-label-sm text-xs text-on-primary-container font-bold uppercase tracking-wider">
              🎓 Weekly Meal Pass
            </span>
            <span className="font-title-md md:font-headline-md text-lg md:text-2xl font-extrabold text-on-primary mt-1">
              Daily Healthy Lunch to Campus @ ₹99/day
            </span>
            <span className="font-body-sm text-xs text-on-primary/85 mt-1 leading-relaxed">
              Pause anytime • Zero delivery fee • Delivered hot to your hostel gate
            </span>
          </div>
          <button 
            onClick={() => navigate('marketplace')}
            className="bg-surface-container-lowest text-primary-container font-label-md text-sm px-6 py-2.5 rounded-full shadow-md font-extrabold active:scale-95 hover:bg-surface-container-low transition-all shrink-0" 
            type="button"
          >
            Get Campus Pass
          </button>
        </div>
      </section>

      {/* Mini About & Contact quick link card */}
      <section className="px-margin mt-5">
        <div className="bg-surface-container-lowest rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between text-on-surface-variant shadow-sm border border-surface-container gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-fixed/40 text-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]">support_agent</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-md text-sm text-on-surface font-bold">Need diet guidance or custom macros?</span>
              <span className="font-body-sm text-xs text-outline">WhatsApp nutritionist support · Available 8 AM - 11 PM</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('contact')}
            className="px-4 py-2 rounded-full bg-surface-container-low text-primary-container font-label-md text-xs font-bold hover:bg-primary-container hover:text-on-primary transition-all shrink-0 flex items-center gap-1.5" 
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>Chat with Nutritionist</span>
          </button>
        </div>
      </section>
    </div>
  );
}
