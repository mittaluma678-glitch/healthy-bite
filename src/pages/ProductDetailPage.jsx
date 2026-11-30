import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage({ product, navigate, onBack }) {
  // If no product is provided, fallback to the flagship Moong Dal Chilla
  const currentProduct = product || PRODUCTS.find(p => p.id === 'chilla') || PRODUCTS[0];
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedPortion, setSelectedPortion] = useState(
    currentProduct.portions?.[0] || { id: "std", label: "Standard", extra: 0 }
  );
  const [selectedDips, setSelectedDips] = useState(
    currentProduct.dips?.filter(d => d.defaultChecked) || []
  );
  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  // Price calculations
  const extraPortionCost = selectedPortion?.extra || 0;
  const extraDipsCost = selectedDips.reduce((sum, dip) => sum + (dip.extra || 0), 0);
  const unitPrice = currentProduct.price + extraPortionCost + extraDipsCost;
  const totalPrice = unitPrice * quantity;

  const toggleDip = (dip) => {
    setSelectedDips(prev => {
      const exists = prev.some(d => d.id === dip.id);
      if (exists) {
        return prev.filter(d => d.id !== dip.id);
      } else {
        return [...prev, dip];
      }
    });
  };

  const handleAddToCart = () => {
    addToCart(currentProduct, quantity, {
      portion: selectedPortion.label,
      extraPortionCost,
      dips: selectedDips.map(d => d.label),
      extraDipsCost
    });

    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
    }, 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentProduct.name,
        text: `Check out ${currentProduct.name} with ${currentProduct.protein}g protein on HealthyBite!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="flex flex-col w-full pb-36 max-w-4xl mx-auto">
      {/* Top Utility Nav */}
      <div className="flex items-center justify-between px-margin py-3 border-b border-surface-container">
        <button 
          onClick={onBack || (() => navigate('marketplace'))}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
          type="button"
          title="Back to dishes"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>

        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-xs font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          <span>FRESH ON ORDER</span>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleShare}
            aria-label="Share Meal" 
            className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface shadow-sm active:scale-95 transition-transform hover:bg-surface-container" 
            type="button"
            title="Share with campus friends"
          >
            <span className="material-symbols-outlined text-[19px]">
              {copiedShare ? 'check' : 'share'}
            </span>
          </button>
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            aria-label="Favorite" 
            className={`w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center shadow-sm active:scale-95 transition-transform hover:bg-surface-container ${
              isFavorite ? 'text-error' : 'text-tertiary-container'
            }`} 
            type="button"
          >
            <span className="material-symbols-outlined text-[19px]" style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}>
              favorite
            </span>
          </button>
        </div>
      </div>

      {copiedShare && (
        <div className="mx-margin mt-2 p-2 bg-primary-container text-on-primary text-xs font-bold rounded-xl text-center animate-in fade-in">
          Link copied to clipboard! Share with your friends.
        </div>
      )}

      {/* Hero Visual Showcase */}
      <div className="px-margin my-4">
        <div className="relative w-full aspect-[4/3] max-h-[380px] rounded-3xl overflow-hidden shadow-md bg-surface-container border border-surface-container">
          <img 
            alt={currentProduct.name} 
            className="w-full h-full object-cover" 
            src={currentProduct.image} 
          />

          {/* Overlay Floating Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            <span className="px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label-sm text-xs font-bold shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_fire_department
              </span>
              <span>{currentProduct.highlightBadge || "Bestseller"}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container-lowest/95 backdrop-blur-md text-primary font-label-sm text-xs font-bold shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <span>Nutritionist Approved</span>
            </span>
          </div>

          {/* Veg Indicator Emblem */}
          <div className="absolute bottom-3 right-3 bg-surface-container-lowest/95 backdrop-blur-md px-2.5 py-1 rounded-xl flex items-center gap-1.5 shadow-sm border border-surface-container">
            <div className="w-3.5 h-3.5 rounded bg-white flex items-center justify-center p-0.5 border border-primary-container">
              <div className="w-2 h-2 rounded-full bg-primary-container"></div>
            </div>
            <span className="font-label-sm text-xs text-on-surface font-bold">
              {currentProduct.dietType || "100% Plant & Dairy"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Headline, Price & Rating */}
      <section className="px-margin flex flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-2xl md:text-3xl text-on-surface font-extrabold leading-tight">
            {currentProduct.name}
          </h1>
        </div>

        <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
          {currentProduct.longDescription || currentProduct.description}
        </p>

        {/* Social Proof & Speed Strip */}
        <div className="flex items-center flex-wrap gap-3 pt-1">
          <div className="flex items-center gap-1 bg-surface-container-high px-2.5 py-1 rounded-full">
            <span className="material-symbols-outlined text-[15px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
            <span className="font-label-md text-xs font-bold text-on-surface">{currentProduct.rating}</span>
            <span className="font-body-sm text-[11px] text-on-surface-variant">({currentProduct.reviewsCount} student reviews)</span>
          </div>

          <div className="flex items-center gap-1 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[16px] text-primary-container">timer</span>
            <span className="font-semibold text-on-surface">{currentProduct.prepTime} prep & hot delivery</span>
          </div>
        </div>

        {/* Pricing Row */}
        <div className="flex items-baseline gap-2 pt-2">
          <span className="font-currency-md text-2xl text-on-surface font-extrabold">
            ₹{unitPrice}
          </span>
          {currentProduct.originalPrice && (
            <span className="font-body-md text-sm line-through text-outline">
              ₹{currentProduct.originalPrice + extraPortionCost}
            </span>
          )}
          {currentProduct.discountPercent && (
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-xs font-bold">
              {currentProduct.discountPercent}% OFF
            </span>
          )}
        </div>
      </section>

      {/* Interactive Nutritionist Breakdown Card with Visual Gauges */}
      <section className="px-margin mt-6">
        <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-surface-container">
          <div className="flex items-center justify-between pb-3 border-b border-surface-container">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[22px]">nutrition</span>
              <h3 className="font-title-sm text-base text-on-surface font-bold">Nutritionist Breakdown</h3>
            </div>
            <span className="font-label-sm text-xs text-primary font-bold px-2.5 py-1 rounded-full bg-surface-container">
              ⚡ Clean Fuel
            </span>
          </div>

          {/* Macro Split Gauges */}
          <div className="grid grid-cols-4 gap-2 pt-4 text-center">
            {/* Protein */}
            <div className="flex flex-col items-center p-2 rounded-2xl bg-surface-container-low border border-surface-container">
              <div className="relative w-12 h-12 flex items-center justify-center mb-1">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
                  <path className="text-primary-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="65, 100" strokeLinecap="round" strokeWidth="3.5"></path>
                </svg>
                <span className="absolute font-bold text-xs text-on-surface">{currentProduct.protein}g</span>
              </div>
              <span className="font-label-sm text-[11px] text-on-surface font-bold">Protein</span>
              <span className="text-[10px] text-primary-container font-semibold">Primary Goal</span>
            </div>

            {/* Calories */}
            <div className="flex flex-col items-center p-2 rounded-2xl bg-surface-container-low border border-surface-container">
              <div className="relative w-12 h-12 flex items-center justify-center mb-1">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
                  <path className="text-tertiary-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="50, 100" strokeLinecap="round" strokeWidth="3.5"></path>
                </svg>
                <span className="absolute font-bold text-[11px] text-on-surface">{currentProduct.calories}</span>
              </div>
              <span className="font-label-sm text-[11px] text-on-surface font-bold">kcal</span>
              <span className="text-[10px] text-outline">Energy</span>
            </div>

            {/* Carbs */}
            <div className="flex flex-col items-center p-2 rounded-2xl bg-surface-container-low border border-surface-container">
              <div className="relative w-12 h-12 flex items-center justify-center mb-1">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
                  <path className="text-amber-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="40, 100" strokeLinecap="round" strokeWidth="3.5"></path>
                </svg>
                <span className="absolute font-bold text-xs text-on-surface">{currentProduct.carbs || 30}g</span>
              </div>
              <span className="font-label-sm text-[11px] text-on-surface font-bold">Carbs</span>
              <span className="text-[10px] text-outline">Complex</span>
            </div>

            {/* Fat / Fiber */}
            <div className="flex flex-col items-center p-2 rounded-2xl bg-surface-container-low border border-surface-container">
              <div className="relative w-12 h-12 flex items-center justify-center mb-1">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5"></path>
                  <path className="text-emerald-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="30, 100" strokeLinecap="round" strokeWidth="3.5"></path>
                </svg>
                <span className="absolute font-bold text-xs text-on-surface">{currentProduct.fat || 8}g</span>
              </div>
              <span className="font-label-sm text-[11px] text-on-surface font-bold">Good Fats</span>
              <span className="text-[10px] text-outline">Cold-Pressed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portion Size Customization */}
      {currentProduct.portions && currentProduct.portions.length > 0 && (
        <section className="px-margin mt-5">
          <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-surface-container">
            <h3 className="font-title-sm text-base text-on-surface font-bold mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary-container text-[20px]">tune</span>
              Select Portion Size
            </h3>
            <div className="flex flex-col gap-2.5">
              {currentProduct.portions.map(portion => {
                const isSelected = selectedPortion?.id === portion.id;
                return (
                  <label 
                    key={portion.id}
                    onClick={() => setSelectedPortion(portion)}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-primary-container bg-primary-fixed/20 shadow-sm' 
                        : 'border-surface-container hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-primary-container bg-primary-container' : 'border-outline'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                      </div>
                      <span className="font-label-md text-sm text-on-surface font-bold">{portion.label}</span>
                    </div>
                    <span className="text-xs font-bold text-on-surface">
                      {portion.extra === 0 ? 'Included' : `+₹${portion.extra}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Dips & Accompaniments */}
      {currentProduct.dips && currentProduct.dips.length > 0 && (
        <section className="px-margin mt-5">
          <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-surface-container">
            <h3 className="font-title-sm text-base text-on-surface font-bold mb-3 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary-container text-[20px]">restaurant</span>
              Fresh Accompaniments & Dips
            </h3>
            <div className="flex flex-col gap-2.5">
              {currentProduct.dips.map(dip => {
                const isChecked = selectedDips.some(d => d.id === dip.id);
                return (
                  <label 
                    key={dip.id}
                    onClick={() => toggleDip(dip)}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      isChecked 
                        ? 'border-primary-container bg-primary-fixed/15 shadow-sm' 
                        : 'border-surface-container hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                        isChecked ? 'border-primary-container bg-primary-container text-on-primary' : 'border-outline'
                      }`}>
                        {isChecked && <span className="material-symbols-outlined text-[16px]">check</span>}
                      </div>
                      <span className="font-label-md text-sm text-on-surface font-medium">{dip.label}</span>
                    </div>
                    <span className="text-xs font-bold text-on-surface">
                      {dip.extra === 0 ? 'Free' : `+₹${dip.extra}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Sticky Bottom Add-to-Plate Bar */}
      <aside className="fixed bottom-0 left-0 right-0 z-40 px-margin pb-safe bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-container shadow-2xl">
        <div className="max-w-md mx-auto py-3 flex items-center justify-between gap-4">
          {/* Quantity Stepper */}
          <div className="flex items-center bg-surface-container-low rounded-full px-2 py-1.5 border border-surface-container shadow-sm">
            <button 
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container active:scale-90 transition-transform"
              type="button"
              title="Minus"
            >
              <span className="material-symbols-outlined text-[18px]">remove</span>
            </button>
            <span className="font-title-sm text-sm font-bold px-3 min-w-[28px] text-center text-on-surface">
              {quantity}
            </span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container active:scale-90 transition-transform"
              type="button"
              title="Plus"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>

          {/* Add to Plate CTA Button */}
          <button 
            onClick={handleAddToCart}
            className={`flex-1 py-3 px-5 rounded-full font-label-lg text-sm font-extrabold flex items-center justify-between shadow-lg active:scale-98 transition-all ${
              addedToast 
                ? 'bg-primary text-on-primary' 
                : 'bg-primary-container text-on-primary hover:bg-primary'
            }`}
            type="button"
          >
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase font-bold opacity-80 leading-none">Total</span>
              <span className="font-currency-md text-base leading-tight mt-0.5">₹{totalPrice}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">
                {addedToast ? 'done' : 'shopping_bag'}
              </span>
              <span>{addedToast ? 'Added to Bag!' : 'Add to Plate'}</span>
            </div>
          </button>
        </div>
      </aside>
    </div>
  );
}
