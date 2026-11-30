import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProfilePage({ navigate }) {
  const { user, logout } = useAuth();
  const { deliveryAddress } = useCart();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-margin py-8 text-center max-w-md mx-auto">
        <span className="material-symbols-outlined text-5xl text-outline mb-2">person_off</span>
        <h2 className="font-bold text-lg text-on-surface">You are not logged in</h2>
        <p className="text-xs text-on-surface-variant mt-1 mb-4">Please log in to view your student profile and orders.</p>
        <button 
          onClick={() => navigate('login')}
          className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-bold text-xs"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-24 md:pb-16 max-w-2xl mx-auto px-margin pt-4">
      {/* Profile Header Card */}
      <div className="bg-surface-container-lowest p-5 rounded-3xl border border-surface-container shadow-sm flex items-center gap-4">
        <img 
          alt={user.name} 
          src={user.avatar} 
          className="w-16 h-16 rounded-full object-cover border-2 border-primary-container shrink-0 shadow-sm"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-title-md text-lg font-extrabold text-on-surface truncate">
              {user.name}
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-[10px]">
              CAMPUS PRO
            </span>
          </div>
          <p className="text-xs text-on-surface-variant truncate">{user.email}</p>
          <p className="text-[11px] text-outline truncate">{user.campus}</p>
        </div>
      </div>

      {/* Health Streak & Loyalty Points Row */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {/* Streak */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">local_fire_department</span>
          </div>
          <div>
            <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">Clean Meal Streak</span>
            <span className="font-headline-md text-base md:text-lg font-extrabold text-on-surface">14 Days 🔥</span>
          </div>
        </div>

        {/* Loyalty */}
        <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]">savings</span>
          </div>
          <div>
            <span className="text-[10px] text-outline uppercase font-bold tracking-wider block">Bite Coins</span>
            <span className="font-headline-md text-base md:text-lg font-extrabold text-primary-container">420 Coins</span>
          </div>
        </div>
      </div>

      {/* Account Settings & Quick Links */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container shadow-sm mt-5 overflow-hidden">
        <div className="p-4 border-b border-surface-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-container text-[20px]">apartment</span>
            <span className="font-bold text-xs text-on-surface">Active Delivery Address</span>
          </div>
          <span className="text-[10px] bg-primary-fixed/40 text-primary font-bold px-2 py-0.5 rounded">Default</span>
        </div>
        <div className="p-4 text-xs text-on-surface-variant">
          <p className="font-bold text-on-surface">{deliveryAddress?.line1}</p>
          <p className="mt-0.5">{deliveryAddress?.line2}</p>
        </div>
      </div>

      {/* Navigation Options List */}
      <div className="bg-surface-container-lowest rounded-3xl border border-surface-container shadow-sm mt-4 divide-y divide-surface-container overflow-hidden">
        <button 
          onClick={() => navigate('orders')}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px] text-primary-container">receipt_long</span>
            <span className="text-xs font-bold text-on-surface">Your Orders & Live Tracking</span>
          </div>
          <span className="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
        </button>

        <button 
          onClick={() => navigate('seller-hub')}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px] text-primary-container">storefront</span>
            <span className="text-xs font-bold text-on-surface">Kitchen Seller Hub Portal</span>
          </div>
          <span className="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
        </button>

        <button 
          onClick={() => navigate('about')}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px] text-primary-container">info</span>
            <span className="text-xs font-bold text-on-surface">About HealthyBite Mission</span>
          </div>
          <span className="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
        </button>

        <button 
          onClick={() => navigate('contact')}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px] text-primary-container">support_agent</span>
            <span className="text-xs font-bold text-on-surface">Help & Nutritionist Chat</span>
          </div>
          <span className="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
        </button>

        <button 
          onClick={() => {
            logout();
            navigate('login');
          }}
          className="w-full p-4 flex items-center justify-between hover:bg-error-container/20 transition-colors text-left text-error"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px]">logout</span>
            <span className="text-xs font-bold">Log Out</span>
          </div>
          <span className="material-symbols-outlined text-[18px]">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
