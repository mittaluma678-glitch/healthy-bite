import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

export default function CartCheckoutPage({ navigate }) {
  const { 
    items, 
    totalItemsCount,
    subtotal, 
    discountAmount, 
    deliveryFee, 
    packagingFee, 
    taxes, 
    grandTotal, 
    promoCode, 
    promoApplied, 
    applyPromo, 
    removePromo, 
    deliveryAddress, 
    deliveryNote, 
    setDeliveryNote,
    incrementQuantity, 
    decrementQuantity, 
    removeFromCart, 
    clearCart 
  } = useCart();

  const { placeOrder } = useOrders();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI, GPAY, CARD, COD
  const [isOrdering, setIsOrdering] = useState(false);

  const DELIVERY_CHIPS = [
    "Leave at hostel gate",
    "Call on arrival",
    "Don't ring bell",
    "Extra mint dip"
  ];

  const handleChipClick = (chip) => {
    if (!deliveryNote.includes(chip)) {
      setDeliveryNote(deliveryNote ? `${deliveryNote}, ${chip}` : chip);
    }
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!inputCoupon) return;
    const res = applyPromo(inputCoupon);
    setCouponMsg(res);
    setTimeout(() => setCouponMsg(null), 3000);
  };

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    setIsOrdering(true);

    setTimeout(() => {
      const orderId = placeOrder(items, grandTotal, deliveryAddress, deliveryNote, paymentMethod);
      clearCart();
      setIsOrdering(false);
      navigate('orders');
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-margin py-12 text-center max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-outline mb-4">
          <span className="material-symbols-outlined text-[40px]">shopping_bag</span>
        </div>
        <h2 className="font-headline-lg-mobile text-xl text-on-surface font-extrabold">Your Meal Box is Empty</h2>
        <p className="font-body-sm text-sm text-on-surface-variant mt-1.5 mb-6">
          Looks like you haven't added any wholesome meals yet. Explore our high-protein dishes and salads!
        </p>
        <button 
          onClick={() => navigate('marketplace')}
          className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-sm font-bold shadow-md hover:bg-primary transition-all active:scale-95 flex items-center gap-2"
        >
          <span>Explore Healthy Meals</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full pb-36 max-w-2xl mx-auto">
      {/* Express Promise Banner */}
      <section className="px-margin mt-3">
        <div className="bg-surface-container-high rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 border border-surface-container">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                bolt
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-title-sm text-sm font-bold text-on-surface">Express Delivery in 22 mins</span>
                <span className="inline-flex items-center px-1.5 py-0.2 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px] font-bold">
                  LIVE
                </span>
              </div>
              <p className="font-body-sm text-xs text-on-surface-variant truncate">
                Eco-friendly hot insulated packaging guaranteed
              </p>
            </div>
          </div>
          <div className="shrink-0 text-primary-container">
            <span className="material-symbols-outlined text-[22px]">eco</span>
          </div>
        </div>
      </section>

      {/* Delivery Address Selector */}
      <section className="px-margin mt-3">
        <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-surface-container">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center shrink-0 mt-0.5 text-primary-container">
                <span className="material-symbols-outlined text-[20px]">apartment</span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-label-md text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                    Delivering to
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-[10px] font-semibold">
                    {deliveryAddress?.title || "Campus Hub"}
                  </span>
                </div>
                <p className="font-title-sm text-sm text-on-surface mt-0.5 truncate font-bold">
                  {deliveryAddress?.line1}
                </p>
                <p className="font-body-sm text-xs text-on-surface-variant truncate">
                  {deliveryAddress?.line2}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-surface-container/60 flex items-center gap-1.5 text-on-surface-variant text-xs">
            <span className="material-symbols-outlined text-[16px] text-secondary">alternate_email</span>
            <span className="truncate">Alt address available: Desk 4B, WeWork Koramangala</span>
          </div>
        </div>
      </section>

      {/* Cart Items List */}
      <section className="px-margin mt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="font-headline-lg-mobile text-lg text-on-surface font-extrabold">Your Meal Box</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-xs font-bold">
              {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button 
            onClick={() => navigate('marketplace')}
            className="text-xs font-bold text-primary-container hover:underline flex items-center gap-0.5"
          >
            <span>+ Add More</span>
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {items.map(item => (
            <div 
              key={item.id}
              className="bg-surface-container-lowest rounded-2xl p-3.5 shadow-sm flex items-center gap-3 border border-surface-container"
            >
              {/* Thumbnail */}
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-surface-container relative">
                <img 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                  src={item.image} 
                />
                <div className="absolute top-1 left-1 w-3.5 h-3.5 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                </div>
              </div>

              {/* Item Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-title-sm text-xs md:text-sm text-on-surface font-bold truncate">
                    {item.name}
                  </h3>
                  <span className="font-currency-md text-sm text-on-surface font-extrabold shrink-0">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
                <p className="font-body-sm text-[11px] text-on-surface-variant truncate mt-0.5">
                  {item.portion} {item.dips?.length > 0 ? `• ${item.dips.join(', ')}` : ''}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] text-outline font-semibold">₹{item.price} each</span>
                  <div className="flex items-center bg-surface-container-low rounded-full px-2 py-0.5 border border-surface-container">
                    <button 
                      onClick={() => decrementQuantity(item.id)}
                      className="w-5 h-5 flex items-center justify-center text-on-surface-variant hover:text-error active:scale-90"
                      title="Minus"
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        {item.quantity === 1 ? 'delete' : 'remove'}
                      </span>
                    </button>
                    <span className="font-label-md text-xs font-bold px-2.5 min-w-[16px] text-center text-on-surface">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => incrementQuantity(item.id)}
                      className="w-5 h-5 flex items-center justify-center text-on-surface-variant hover:text-primary-container active:scale-90"
                      title="Plus"
                    >
                      <span className="material-symbols-outlined text-[15px]">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery Instructions Chips */}
      <section className="px-margin mt-5">
        <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-surface-container">
          <label className="font-label-md text-xs font-bold text-on-surface mb-2 block" htmlFor="delivery-note">
            Delivery Instructions for Rider
          </label>
          <input 
            id="delivery-note"
            className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface placeholder:text-outline"
            placeholder="e.g. Leave with security guard, call when arrived"
            value={deliveryNote}
            onChange={(e) => setDeliveryNote(e.target.value)}
          />
          <div className="flex gap-2 overflow-x-auto no-scrollbar mt-2.5">
            {DELIVERY_CHIPS.map((chip, idx) => (
              <button 
                key={idx}
                onClick={() => handleChipClick(chip)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold hover:bg-primary-container hover:text-on-primary transition-colors active:scale-95" 
                type="button"
              >
                + {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bill Details Breakdown */}
      <section className="px-margin mt-5">
        <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-surface-container flex flex-col gap-2.5">
          <h3 className="font-title-sm text-sm text-on-surface font-extrabold pb-2 border-b border-surface-container">
            Bill Details
          </h3>

          <div className="flex justify-between text-xs text-on-surface-variant">
            <span>Item Total ({totalItemsCount} items)</span>
            <span className="text-on-surface font-semibold">₹{subtotal}</span>
          </div>

          {/* Promo code applied row */}
          {promoApplied ? (
            <div className="flex justify-between text-xs text-primary-container font-semibold bg-primary-fixed/25 px-2.5 py-1 rounded-lg">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">local_activity</span>
                Coupon ({promoCode})
              </span>
              <div className="flex items-center gap-1.5">
                <span>-₹{discountAmount}</span>
                <button 
                  onClick={removePromo}
                  className="text-error hover:underline text-[10px] ml-1 font-bold"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleApplyCoupon} className="flex gap-2 my-1">
              <input 
                className="flex-1 px-3 py-1.5 bg-surface-container-low rounded-xl text-xs uppercase font-bold border border-surface-container focus:outline-none"
                placeholder="Enter Coupon (HEALTHY25)"
                value={inputCoupon}
                onChange={(e) => setInputCoupon(e.target.value)}
              />
              <button 
                type="submit"
                className="px-3.5 py-1.5 rounded-xl bg-primary-container text-on-primary text-xs font-bold hover:bg-primary"
              >
                Apply
              </button>
            </form>
          )}

          {couponMsg && (
            <p className={`text-[11px] font-bold ${couponMsg.success ? 'text-primary-container' : 'text-error'}`}>
              {couponMsg.message}
            </p>
          )}

          <div className="flex justify-between text-xs text-on-surface-variant">
            <span>Delivery Partner Fee (Express 22m)</span>
            <span className="text-on-surface font-semibold">
              {deliveryFee === 0 ? <span className="text-primary-container font-bold">FREE</span> : `₹${deliveryFee}`}
            </span>
          </div>

          <div className="flex justify-between text-xs text-on-surface-variant">
            <span>Eco-friendly Thermal Packaging</span>
            <span className="text-on-surface font-semibold">₹{packagingFee}</span>
          </div>

          <div className="flex justify-between text-xs text-on-surface-variant">
            <span>Taxes and Restaurant Charges (5% GST)</span>
            <span className="text-on-surface font-semibold">₹{taxes}</span>
          </div>

          <div className="flex justify-between text-sm text-on-surface font-extrabold pt-2 border-t border-surface-container">
            <div>
              <span>Grand Total</span>
              {discountAmount > 0 && (
                <p className="text-[11px] text-primary-container font-semibold">
                  You saved ₹{discountAmount} on this order
                </p>
              )}
            </div>
            <span className="text-base text-primary-container">₹{grandTotal}</span>
          </div>
        </div>
      </section>

      {/* 100% Refund Policy Banner */}
      <section className="px-margin mt-3">
        <div className="bg-surface-container-high rounded-2xl p-3.5 shadow-sm flex items-start gap-3 border border-surface-container">
          <div className="w-8 h-8 rounded-full bg-surface-container-lowest text-primary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
          </div>
          <div className="min-w-0">
            <p className="font-label-md text-xs text-on-surface font-bold">100% Quality & Refund Guarantee</p>
            <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
              Freshly cooked guarantee. Instant zero-question refund if you cancel within 60s of order placement.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Checkout Bar */}
      <aside className="fixed bottom-16 md:bottom-0 left-0 right-0 z-40 px-margin pb-safe bg-surface-container-lowest/95 backdrop-blur-xl border-t border-surface-container shadow-2xl">
        <div className="max-w-md mx-auto py-3 flex flex-col gap-2">
          {/* Payment Method selector */}
          <div className="flex items-center justify-between text-xs px-1">
            <div className="flex items-center gap-1.5 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px] text-primary-container">account_balance_wallet</span>
              <span>Payment Mode:</span>
              <span className="font-bold text-on-surface">{paymentMethod}</span>
            </div>
            <div className="flex gap-1.5">
              {['UPI', 'GPay', 'Card', 'COD'].map(m => (
                <button
                  key={m}
                  onClick={() => setPaymentMethod(m)}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                    paymentMethod === m ? 'bg-primary-container text-on-primary' : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Place Order CTA */}
          <button 
            disabled={isOrdering}
            onClick={handlePlaceOrder}
            className="w-full py-3 px-5 rounded-full bg-primary-container text-on-primary font-label-lg text-sm font-bold flex items-center justify-between shadow-lg active:scale-98 hover:bg-primary transition-all disabled:opacity-75"
            type="button"
          >
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90 leading-none">Total Payable</span>
              <span className="font-headline-md text-base md:text-lg text-on-primary leading-tight mt-0.5">₹{grandTotal}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-surface-container-lowest/20 px-3.5 py-1.5 rounded-full">
              <span>{isOrdering ? 'Confirming Order...' : 'Place Order'}</span>
              <span className="material-symbols-outlined text-[18px]">
                {isOrdering ? 'hourglass_top' : 'arrow_forward'}
              </span>
            </div>
          </button>
        </div>
      </aside>
    </div>
  );
}
