import React from 'react';
import { useOrders } from '../context/OrderContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export default function OrdersPage({ navigate }) {
  const { orders } = useOrders();
  const { addToCart } = useCart();

  const getStepProgress = (status) => {
    switch (status) {
      case 'placed': return 1;
      case 'in_prep': return 2;
      case 'ready': return 3;
      case 'out_for_delivery': return 4;
      case 'delivered': return 5;
      default: return 1;
    }
  };

  const handleReorder = (order) => {
    order.items.forEach(item => {
      const matched = PRODUCTS.find(p => p.name === item.name) || PRODUCTS[0];
      addToCart(matched, item.qty || 1);
    });
    navigate('cart');
  };

  return (
    <div className="flex flex-col w-full pb-24 md:pb-16 max-w-3xl mx-auto px-margin pt-3">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-xl md:text-2xl text-on-surface font-extrabold">
            Your Orders
          </h1>
          <p className="font-body-sm text-xs text-on-surface-variant">
            Live delivery tracking & previous wholesome meals
          </p>
        </div>
        <button 
          onClick={() => navigate('marketplace')}
          className="text-xs font-bold text-primary-container bg-primary-fixed/30 px-3 py-1.5 rounded-full hover:bg-primary-fixed/50 transition-colors"
        >
          Order Food
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="p-12 text-center bg-surface-container-lowest rounded-3xl border border-surface-container my-6">
          <span className="material-symbols-outlined text-5xl text-outline mb-2">receipt_long</span>
          <h3 className="font-title-md font-bold text-on-surface text-lg">No orders placed yet</h3>
          <p className="text-xs text-on-surface-variant mt-1 mb-4">
            Order your first wholesome, high-protein meal today!
          </p>
          <button 
            onClick={() => navigate('marketplace')}
            className="px-5 py-2 rounded-full bg-primary-container text-on-primary text-xs font-bold shadow-md hover:bg-primary transition-all"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map(order => {
            const step = getStepProgress(order.status);
            const isDelivered = order.status === 'delivered';

            return (
              <div 
                key={order.id}
                className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 shadow-sm border border-surface-container flex flex-col gap-3"
              >
                {/* Header Row */}
                <div className="flex items-start justify-between pb-3 border-b border-surface-container">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-on-surface">{order.id}</span>
                      <span className={`px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-bold ${
                        isDelivered 
                          ? 'bg-surface-container text-on-surface-variant' 
                          : 'bg-primary-fixed text-on-primary-fixed-variant animate-pulse'
                      }`}>
                        {order.statusLabel}
                      </span>
                    </div>
                    <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                      Placed: {order.placedAt} • Total: <strong className="text-on-surface">₹{order.total}</strong>
                    </p>
                  </div>

                  {!isDelivered && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-primary-container tracking-wider block">Estimated</span>
                      <span className="text-xs font-extrabold text-on-surface">{order.estimatedDelivery}</span>
                    </div>
                  )}
                </div>

                {/* Progress Stepper for Active Orders */}
                {!isDelivered && (
                  <div className="my-2 px-1">
                    <div className="relative flex items-center justify-between">
                      {/* Connection bar */}
                      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-surface-container rounded z-0">
                        <div 
                          className="h-full bg-primary-container rounded transition-all duration-500"
                          style={{ width: `${((step - 1) / 3) * 100}%` }}
                        ></div>
                      </div>

                      {/* Step Dots */}
                      {[
                        { s: 1, label: "Confirmed" },
                        { s: 2, label: "Cooking" },
                        { s: 3, label: "Ready" },
                        { s: 4, label: "On Way" }
                      ].map(st => {
                        const isPassed = step >= st.s;
                        return (
                          <div key={st.s} className="relative z-10 flex flex-col items-center">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                              isPassed 
                                ? 'bg-primary-container text-on-primary shadow-sm' 
                                : 'bg-surface-container text-outline'
                            }`}>
                              {isPassed ? (
                                <span className="material-symbols-outlined text-[14px]">check</span>
                              ) : (
                                st.s
                              )}
                            </div>
                            <span className="text-[10px] font-semibold text-on-surface-variant mt-1">
                              {st.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Rider Card if active */}
                    {order.rider && (
                      <div className="mt-4 p-3 bg-surface-container-low rounded-xl flex items-center justify-between border border-surface-container">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-primary-container/20 text-primary-container flex items-center justify-center">
                            <span className="material-symbols-outlined text-[20px]">two_wheeler</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-on-surface">{order.rider.name}</p>
                            <p className="text-[10px] text-on-surface-variant">{order.rider.vehicle}</p>
                          </div>
                        </div>
                        <a 
                          href="#" onClick={e => { e.preventDefault(); alert("Demo project: calling is not available."); }}
                          className="px-3 py-1 rounded-full bg-surface-container-lowest text-primary-container text-xs font-bold shadow-sm border border-surface-container hover:bg-primary-container hover:text-on-primary transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[14px]">call</span>
                          <span>Call Rider</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* Items Ordered */}
                <div className="flex flex-col gap-1.5 py-1">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs text-on-surface">
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span>
                        <span className="font-medium">{it.name} <span className="text-outline">× {it.qty}</span></span>
                      </div>
                      <span className="font-semibold text-on-surface">₹{it.price * it.qty}</span>
                    </div>
                  ))}
                </div>

                {/* Footer details & Action */}
                <div className="pt-2 border-t border-surface-container/60 flex items-center justify-between text-xs">
                  <div className="text-[11px] text-on-surface-variant truncate max-w-[70%]">
                    <span className="font-semibold text-on-surface">Delivering to: </span>
                    {order.deliveryLocation}
                  </div>
                  <button 
                    onClick={() => handleReorder(order)}
                    className="px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-md text-xs font-bold hover:bg-primary transition-all active:scale-95"
                  >
                    Reorder
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
