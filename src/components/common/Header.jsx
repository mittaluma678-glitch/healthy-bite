import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Header({ currentPath, navigate }) {
  const { totalItemsCount, deliveryAddress, setDeliveryAddress } = useCart();
  const { user, isLoggedIn } = useAuth();
  const [showLocationModal, setShowLocationModal] = useState(false);

  const LOCATIONS = [
    { title: "Campus Hub", line1: "Room 304, Kaveri Hostel", line2: "Christ University Main Campus, Bengaluru" },
    { title: "Co-Working Office", line1: "Desk 4B, WeWork Koramangala", line2: "4th Block, 80 Feet Rd, Bengaluru" },
    { title: "Student PG", line1: "Flat 202, Green Living Residency", line2: "Tavarekere Main Rd, BTM 1st Stage" }
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 pt-safe bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container/60">
        <div className="max-w-6xl mx-auto h-16 px-margin flex items-center justify-between gap-space-sm">
          {/* Logo & Delivery Address */}
          <div className="flex items-center gap-space-sm min-w-0 flex-1">
            <button 
              onClick={() => navigate('home')}
              className="flex items-center gap-2 shrink-0 group focus:outline-none"
              title="HealthyBite Fresh Market"
            >
              <div className="w-9 h-9 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-bold text-xl shadow-sm group-hover:scale-105 transition-transform">
                🥗
              </div>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-[17px] tracking-tight text-on-surface leading-none">
                  Healthy<span className="text-primary-container">Bite</span>
                </span>
                <span className="text-[10px] text-primary font-semibold tracking-wider uppercase mt-0.5">
                  Fresh Market
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 ml-6 text-sm font-medium">
              <button 
                onClick={() => navigate('home')} 
                className={`transition-colors hover:text-primary-container ${currentPath === 'home' ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5' : 'text-on-surface-variant'}`}
              >
                Home
              </button>
              <button 
                onClick={() => navigate('marketplace')} 
                className={`transition-colors hover:text-primary-container ${currentPath === 'marketplace' ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5' : 'text-on-surface-variant'}`}
              >
                Marketplace
              </button>
              <button 
                onClick={() => navigate('about')} 
                className={`transition-colors hover:text-primary-container ${currentPath === 'about' ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5' : 'text-on-surface-variant'}`}
              >
                About Us
              </button>
              <button 
                onClick={() => navigate('contact')} 
                className={`transition-colors hover:text-primary-container ${currentPath === 'contact' ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5' : 'text-on-surface-variant'}`}
              >
                Contact
              </button>
              <button 
                onClick={() => navigate('seller-hub')} 
                className={`transition-colors flex items-center gap-1 hover:text-primary-container ${currentPath === 'seller-hub' ? 'text-primary-container font-bold border-b-2 border-primary-container pb-0.5' : 'text-on-surface-variant'}`}
              >
                <span className="material-symbols-outlined text-[16px]">storefront</span>
                <span>Seller Hub</span>
              </button>
            </nav>

            {/* Location Selector */}
            <button 
              onClick={() => setShowLocationModal(true)}
              className="flex flex-col text-left min-w-0 justify-center min-h-[44px] pr-space-xs ml-auto md:ml-4 group"
              type="button"
            >
              <span className="flex items-center gap-0.5 text-on-surface-variant font-label-sm text-[11px] uppercase tracking-wider">
                Deliver to <span className="material-symbols-outlined text-[14px] leading-none text-primary-container font-bold">location_on</span>
              </span>
              <span className="flex items-center gap-0.5 text-on-surface font-title-sm text-sm truncate font-semibold group-hover:text-primary transition-colors">
                {deliveryAddress?.line1 || "Koramangala 4th Block, Bengaluru"}
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant shrink-0">expand_more</span>
              </span>
            </button>
          </div>

          {/* Action Icons: Cart & Profile */}
          <div className="flex items-center gap-space-xs shrink-0">
            <button 
              onClick={() => navigate('cart')}
              className="relative w-11 h-11 flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
              title="View Cart"
              type="button"
            >
              <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
              {totalItemsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-primary-container text-on-primary font-label-sm text-[11px] rounded-full flex items-center justify-center font-bold animate-pulse">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* User Profile / Login Button */}
            {isLoggedIn && user ? (
              <button 
                onClick={() => navigate('profile')}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container/30 hover:border-primary-container transition-all flex items-center justify-center shrink-0"
                title={`Logged in as ${user.name}`}
                type="button"
              >
                <img 
                  alt={user.name} 
                  className="w-full h-full object-cover" 
                  src={user.avatar} 
                />
              </button>
            ) : (
              <button 
                onClick={() => navigate('login')}
                className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-colors flex items-center gap-1"
                type="button"
              >
                <span className="material-symbols-outlined text-[16px]">account_circle</span>
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Address Switcher Modal */}
      {showLocationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-5 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container text-[22px]">location_on</span>
                <h3 className="font-title-md font-bold text-on-surface">Choose Delivery Address</h3>
              </div>
              <button 
                onClick={() => setShowLocationModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 my-4">
              {LOCATIONS.map((loc, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDeliveryAddress({ title: loc.title, line1: loc.line1, line2: loc.line2 });
                    setShowLocationModal(false);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    deliveryAddress?.line1 === loc.line1 
                      ? 'border-primary-container bg-primary-fixed/20 shadow-sm' 
                      : 'border-outline-variant hover:border-primary-container/50 hover:bg-surface-container-low'
                  }`}
                >
                  <span className="material-symbols-outlined text-primary-container text-[20px] mt-0.5">
                    {idx === 0 ? 'apartment' : idx === 1 ? 'business' : 'home'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-on-surface">{loc.title}</span>
                      {deliveryAddress?.line1 === loc.line1 && (
                        <span className="text-[10px] bg-primary-container text-on-primary px-1.5 py-0.5 rounded-full font-bold">ACTIVE</span>
                      )}
                    </div>
                    <p className="text-xs text-on-surface mt-0.5 truncate">{loc.line1}</p>
                    <p className="text-[11px] text-on-surface-variant truncate">{loc.line2}</p>
                  </div>
                </button>
              ))}
            </div>

            <button 
              onClick={() => setShowLocationModal(false)}
              className="w-full py-2.5 rounded-full bg-surface-container text-on-surface font-label-md text-sm font-semibold hover:bg-surface-container-high transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
