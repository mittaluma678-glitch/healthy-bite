import React from 'react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product, onSelectProduct }) {
  const { getItemQuantity, addToCart, incrementQuantity, decrementQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    incrementQuantity(product.id);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    decrementQuantity(product.id);
  };

  return (
    <article 
      onClick={() => onSelectProduct && onSelectProduct(product)}
      className="bg-surface-container-lowest rounded-2xl shadow-[0_2px_8px_-2px_rgba(31,41,55,0.06)] hover:shadow-lg overflow-hidden flex flex-col group transition-all duration-300 border border-surface-container/80 cursor-pointer"
    >
      {/* Food Image Container */}
      <div className="relative w-full h-44 bg-surface-container-low overflow-hidden">
        <img 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          src={product.image} 
          loading="lazy"
        />

        {/* Veg Marker Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-surface-container-lowest/95 backdrop-blur-md px-2 py-0.5 rounded-full shadow-sm">
          <span className="w-3 h-3 rounded-sm border-[1.5px] border-primary-container flex items-center justify-center p-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
          </span>
          <span className="font-label-sm text-[11px] text-on-surface font-bold">
            {product.dietType || "100% Veg"}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2.5 right-2.5 bg-surface-container-lowest/95 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
          <span className="material-symbols-outlined text-[13px] text-tertiary font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span className="font-label-sm text-xs text-on-surface font-bold">{product.rating}</span>
          {product.reviewsCount && (
            <span className="font-label-sm text-[10px] text-outline">({product.reviewsCount})</span>
          )}
        </div>

        {/* Prep Time / Highlight Ribbon */}
        <div className="absolute bottom-2 left-2.5 bg-inverse-surface/85 backdrop-blur-sm text-inverse-on-surface px-2 py-0.5 rounded font-label-sm text-[11px] flex items-center gap-1">
          <span className="material-symbols-outlined text-[12px]">schedule</span>
          <span>{product.prepTime}</span>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-3.5 flex flex-col flex-1 gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-title-sm text-sm md:text-base text-on-surface font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Description line */}
        <p className="font-body-sm text-xs text-on-surface-variant line-clamp-2">
          {product.description}
        </p>

        {/* Macro Badges Pill Strip */}
        <div className="flex flex-wrap items-center gap-1 my-1">
          {product.badges?.map((badge, idx) => (
            <span 
              key={idx}
              className={`font-label-sm text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                idx === 0 
                  ? 'bg-tertiary-fixed text-on-tertiary-fixed font-bold' 
                  : idx === 1 
                  ? 'bg-surface-container-low text-primary-container font-bold' 
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Price & Stepper CTA */}
        <div className="flex items-center justify-between pt-2 mt-auto border-t border-surface-container/60">
          <div className="flex items-baseline gap-1.5">
            <span className="font-currency-md text-base md:text-lg text-on-surface font-extrabold">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="font-body-sm text-xs text-outline line-through">
                ₹{product.originalPrice}
              </span>
            )}
            {product.discountPercent && (
              <span className="font-label-sm text-[11px] text-primary-container font-bold">
                {product.discountPercent}% off
              </span>
            )}
          </div>

          {/* Stepper / Add button */}
          <div className="dish-action-container" onClick={e => e.stopPropagation()}>
            {quantity === 0 ? (
              <button 
                onClick={handleAdd}
                className="bg-surface-container-lowest text-primary-container border border-primary-container/40 font-label-md text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm hover:bg-primary-container hover:text-on-primary transition-all active:scale-95 flex items-center gap-1"
                type="button"
              >
                <span className="material-symbols-outlined text-[15px]">add</span>
                <span>ADD</span>
              </button>
            ) : (
              <div className="flex items-center bg-primary-container text-on-primary rounded-full px-2 py-1 shadow-sm gap-2">
                <button 
                  onClick={handleDecrement}
                  className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-black/15 active:scale-90 transition-transform"
                  type="button"
                  title="Remove 1"
                >
                  <span className="material-symbols-outlined text-[15px]">remove</span>
                </button>
                <span className="font-label-md text-xs font-bold min-w-[14px] text-center">
                  {quantity}
                </span>
                <button 
                  onClick={handleIncrement}
                  className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-black/15 active:scale-90 transition-transform"
                  type="button"
                  title="Add 1 more"
                >
                  <span className="material-symbols-outlined text-[15px]">add</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
