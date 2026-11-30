import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { PRODUCTS } from '../data/products';

export default function SellerHubPage({ navigate }) {
  const { orders, updateOrderStatus, isKitchenOnline, setIsKitchenOnline } = useOrders();

  // Stock status for catalog items
  const [stockStatus, setStockStatus] = useState({
    chilla: true,
    'beetroot-burger': true,
    'quinoa-bowl': true,
    'berry-smoothie': true,
    'millet-cake': true,
    'sprouts-salad': true
  });

  const activeOrders = orders.filter(o => o.status !== 'delivered');

  const toggleStock = (id) => {
    setStockStatus(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="flex flex-col w-full pb-28 md:pb-16 max-w-4xl mx-auto">
      {/* Top Kitchen Header Card */}
      <div className="px-margin pt-3">
        <div className="bg-surface-container-lowest p-4 md:p-5 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`inline-block w-2 h-2 rounded-full ${isKitchenOnline ? 'bg-primary-container animate-pulse' : 'bg-outline'}`}></span>
                <span className="font-label-sm text-xs text-primary-container uppercase tracking-wider font-bold">
                  Verified Cloud Kitchen
                </span>
              </div>
              <h1 className="font-title-md md:font-headline-md text-lg md:text-xl text-on-surface font-extrabold truncate">
                GreenRoot Healthy Kitchens
              </h1>
              <span className="font-body-sm text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
                <span className="material-symbols-outlined text-[15px] text-primary-container">store</span>
                Koramangala 4th Block, Bengaluru
              </span>
            </div>

            {/* FSSAI Audit Badge */}
            <div className="bg-primary-fixed/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-primary-fixed">
              <span className="material-symbols-outlined text-[18px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              <div className="flex flex-col text-right">
                <span className="text-[9px] text-primary font-bold uppercase tracking-wider leading-none">FSSAI AUDIT</span>
                <span className="text-sm font-extrabold text-primary leading-tight">98<span className="text-[10px] text-primary/70">/100</span></span>
              </div>
            </div>
          </div>

          {/* Live Kitchen Toggle Bar */}
          <div className="bg-surface-container-low px-3 py-2.5 rounded-xl flex items-center justify-between border border-surface-container">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-3 w-3">
                {isKitchenOnline && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                )}
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isKitchenOnline ? 'bg-primary-container' : 'bg-outline'}`}></span>
              </span>
              <span className={`font-label-md text-xs md:text-sm font-bold truncate ${isKitchenOnline ? 'text-on-surface' : 'text-error'}`}>
                {isKitchenOnline ? 'Kitchen Online & Accepting Student Orders' : 'Kitchen Paused (Not Accepting Orders)'}
              </span>
            </div>

            <button 
              onClick={() => setIsKitchenOnline(!isKitchenOnline)}
              aria-label="Toggle kitchen acceptance" 
              className={`w-12 h-6 rounded-full relative p-0.5 transition-colors duration-200 ease-in-out shrink-0 focus:outline-none ${
                isKitchenOnline ? 'bg-primary-container' : 'bg-outline-variant'
              }`} 
              type="button"
            >
              <div className={`w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm transform transition-transform duration-200 ${
                isKitchenOnline ? 'translate-x-6' : 'translate-x-0'
              }`}></div>
            </button>
          </div>
        </div>
      </div>

      {/* Today's Quick Metrics Row */}
      <div className="px-margin mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="font-title-sm text-sm md:text-base font-bold text-on-surface">Today's Pulse</span>
          <span className="font-label-sm text-xs text-on-surface-variant flex items-center gap-1 font-semibold">
            <span className="material-symbols-outlined text-[15px] text-primary-container">sync</span> Live Sync
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Revenue */}
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant mb-1">
              <span className="font-label-sm text-[11px] uppercase font-bold">Today's Revenue</span>
              <span className="material-symbols-outlined text-[18px] text-primary-container">payments</span>
            </div>
            <div>
              <div className="font-currency-md text-lg font-extrabold text-on-surface">₹8,420</div>
              <div className="font-body-sm text-[11px] text-primary-container font-semibold mt-0.5 flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[13px]">arrow_upward</span> 28 orders completed
              </div>
            </div>
          </div>

          {/* Pending Prep */}
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant mb-1">
              <span className="font-label-sm text-[11px] uppercase font-bold">Active Orders</span>
              <span className="material-symbols-outlined text-[18px] text-tertiary">soup_kitchen</span>
            </div>
            <div>
              <div className="font-currency-md text-lg font-extrabold text-tertiary">
                {activeOrders.length} Orders
              </div>
              <div className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                Live on griddle
              </div>
            </div>
          </div>

          {/* Prep Speed */}
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant mb-1">
              <span className="font-label-sm text-[11px] uppercase font-bold">Avg Prep Speed</span>
              <span className="material-symbols-outlined text-[18px] text-primary-container">timer</span>
            </div>
            <div>
              <div className="font-currency-md text-lg font-extrabold text-on-surface">11 mins</div>
              <div className="font-body-sm text-[11px] text-primary-container font-semibold mt-0.5">
                ⚡ 4m faster than campus avg
              </div>
            </div>
          </div>

          {/* Student Rating */}
          <div className="bg-surface-container-lowest p-3.5 rounded-2xl shadow-sm border border-surface-container flex flex-col justify-between">
            <div className="flex items-center justify-between text-on-surface-variant mb-1">
              <span className="font-label-sm text-[11px] uppercase font-bold">Kitchen Rating</span>
              <span className="material-symbols-outlined text-[18px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
            </div>
            <div>
              <div className="font-currency-md text-lg font-extrabold text-on-surface">4.9 / 5.0</div>
              <div className="font-body-sm text-[11px] text-outline mt-0.5">
                Based on 488 campus ratings
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Incoming Order Stream */}
      <section className="px-margin mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-title-sm text-base text-on-surface font-extrabold">
            Live Kitchen Order Queue ({activeOrders.length})
          </h2>
          <span className="text-xs text-primary-container font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-ping"></span>
            Real-time feed
          </span>
        </div>

        {activeOrders.length === 0 ? (
          <div className="p-8 text-center bg-surface-container-lowest rounded-2xl border border-surface-container">
            <span className="material-symbols-outlined text-4xl text-outline mb-1">check_circle</span>
            <p className="font-bold text-sm text-on-surface">All orders cleared!</p>
            <p className="text-xs text-on-surface-variant">Ready for new hungry students.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {activeOrders.map(order => (
              <div 
                key={order.id}
                className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-surface-container flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-on-surface">{order.id}</span>
                      <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">
                        {order.statusLabel}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Customer: <strong className="text-on-surface">{order.customerName}</strong> ({order.deliveryLocation})
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-on-surface">₹{order.total}</span>
                </div>

                {/* Items */}
                <div className="p-3 bg-surface-container-low rounded-xl flex flex-col gap-1 border border-surface-container/60">
                  {order.items.map((it, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="font-semibold text-on-surface">{it.name} × {it.qty}</span>
                      <span className="text-on-surface-variant font-medium">₹{it.price * it.qty}</span>
                    </div>
                  ))}
                  {order.deliveryNote && (
                    <p className="text-[11px] text-tertiary-container font-semibold mt-1">
                      Note: "{order.deliveryNote}"
                    </p>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex items-center justify-end gap-2 pt-1">
                  {order.status === 'placed' && (
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'in_prep', 'Cooking on Griddle')}
                      className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-bold shadow-sm hover:bg-primary active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">skillet</span>
                      <span>Start Cooking</span>
                    </button>
                  )}
                  {order.status === 'in_prep' && (
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'ready', 'Ready for Pickup')}
                      className="px-4 py-2 rounded-full bg-amber-600 text-white text-xs font-bold shadow-sm hover:bg-amber-700 active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>Mark Ready for Pickup</span>
                    </button>
                  )}
                  {order.status === 'ready' && (
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'delivered', 'Delivered Safely')}
                      className="px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-bold shadow-sm hover:bg-primary-container active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">done_all</span>
                      <span>Handover to Rider</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Top Dishes Progress & AI Demand Insight */}
      <section className="px-margin mt-6">
        <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-surface-container flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-title-sm text-sm md:text-base font-bold text-on-surface">
              Today's Most Ordered Healthy Meals
            </h3>
            <span className="text-[11px] text-primary-container font-semibold">Live Analytics</span>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between text-xs text-on-surface mb-1">
                <span className="font-semibold">1. Sprouted Moong Paneer Chilla</span>
                <span className="font-bold">14 orders</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-primary-container h-full rounded-full transition-all duration-500" style={{ width: '72%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-on-surface mb-1">
                <span className="font-semibold">2. Beetroot Millet Burger</span>
                <span className="font-bold">9 orders</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-primary-container h-full rounded-full transition-all duration-500" style={{ width: '48%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-on-surface mb-1">
                <span className="font-semibold">3. Wild Berry Smoothie (Zero Sugar)</span>
                <span className="font-bold">8 orders</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                <div className="bg-primary-container h-full rounded-full transition-all duration-500" style={{ width: '42%' }}></div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-surface-container-low rounded-2xl flex items-center justify-between text-xs border border-surface-container">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[20px]">psychology</span>
              <span className="font-medium text-on-surface">
                <strong>AI Prediction:</strong> Moong Chillas demand surges +35% after 6:00 PM hostel hours!
              </span>
            </div>
            <span className="text-[10px] bg-primary-fixed text-on-primary-fixed px-2 py-0.5 rounded font-bold">PREP BATTER</span>
          </div>
        </div>
      </section>

      {/* Quick Menu Stock Availability Toggles */}
      <section className="px-margin mt-6">
        <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-surface-container">
          <h3 className="font-title-sm text-sm md:text-base font-bold text-on-surface mb-3">
            Menu Item Availability Toggles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRODUCTS.slice(0, 6).map(prod => {
              const inStock = stockStatus[prod.id] !== false;
              return (
                <div 
                  key={prod.id}
                  className="p-3 bg-surface-container-low rounded-2xl flex items-center justify-between border border-surface-container"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <img alt={prod.name} src={prod.image} className="w-9 h-9 rounded-lg object-cover" />
                    <span className="text-xs font-bold text-on-surface truncate">{prod.name}</span>
                  </div>
                  <button 
                    onClick={() => toggleStock(prod.id)}
                    className={`w-11 h-6 rounded-full relative p-0.5 transition-colors duration-200 shrink-0 ${
                      inStock ? 'bg-primary-container' : 'bg-outline-variant'
                    }`}
                    type="button"
                  >
                    <div className={`w-5 h-5 bg-surface-container-lowest rounded-full shadow-sm transform transition-transform duration-200 ${
                      inStock ? 'translate-x-5' : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
