import React from 'react';
import { useCart } from '../../context/CartContext';

export default function BottomNav({ currentPath, navigate }) {
  const { totalItemsCount } = useCart();

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'marketplace', label: 'Marketplace', icon: 'restaurant' },
    { id: 'cart', label: 'Cart', icon: 'shopping_bag', isCart: true },
    { id: 'orders', label: 'Orders', icon: 'receipt_long' },
    { id: 'seller-hub', label: 'Seller Hub', icon: 'storefront' }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-1px_12px_rgba(0,0,0,0.06)] border-t border-surface-container/60">
      <div className="flex justify-around items-center h-16 px-space-xs max-w-lg mx-auto">
        {NAV_ITEMS.map(item => {
          const isActive = currentPath === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex flex-col items-center justify-center min-w-[56px] min-h-[44px] py-1 transition-all ${
                isActive 
                  ? 'text-primary-container font-bold scale-105' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              type="button"
            >
              <div className="relative flex items-center justify-center">
                <span className={`material-symbols-outlined text-[22px] ${isActive ? 'font-bold' : ''}`}>
                  {item.icon}
                </span>
                {item.isCart && totalItemsCount > 0 && (
                  <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-0.5 bg-primary-container text-on-primary font-label-sm text-[9px] rounded-full flex items-center justify-center font-bold">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <span className={`font-label-sm text-[11px] mt-0.5 ${isActive ? 'font-bold text-primary-container' : 'text-on-surface-variant'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
