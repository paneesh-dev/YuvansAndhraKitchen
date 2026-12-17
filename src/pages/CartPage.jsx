import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { BRAND_INFO, WEIGHT_OPTIONS, formatINR } from '../data/products';
import { useCart } from '../context/CartContext';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';
import OrnamentalDivider from '../components/OrnamentalDivider';

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    updateWeight,
    clearCart,
    totalItems,
    subtotal,
    hasUnpricedItems,
  } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    mobile: '',
    address: '',
    city: 'Bengaluru',
    pincode: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [orderSubmittedUrl, setOrderSubmittedUrl] = useState('');

  const handleChange = (field, value) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!customer.name.trim()) nextErrors.name = 'Please enter your full name.';
    const cleanPhone = customer.mobile.replace(/\D/g, '');
    if (cleanPhone.length < 10) nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    if (!customer.address.trim()) nextErrors.address = 'Please enter your delivery address.';
    if (!customer.city.trim()) nextErrors.city = 'Please enter your city.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const url = buildWhatsAppOrderUrl({
      items,
      customer,
      subtotal,
      hasUnpricedItems,
    });
    setOrderSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="bg-parchment min-h-screen pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
            Yuvan&apos;s Andhra Kitchen
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-maroon">
            Shopping Cart &amp; WhatsApp Checkout
          </h1>
          <OrnamentalDivider className="mt-4" />
        </div>

        {items.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-3xl bg-white gold-frame p-10 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-maroon/10 text-maroon flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-brown">Your basket is empty</h2>
            <p className="mt-2 text-sm text-brown-muted">
              Add your favourite homemade Andhra pickles, podis, or non-veg specials to place an
              order.
            </p>
            <Link
              to="/catalog"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-maroon text-cream font-bold text-sm hover:bg-burgundy transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Explore Pickles &amp; Podis
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Cart Items */}
            <section className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-display text-xl font-bold text-brown">
                  Order Items ({totalItems})
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-maroon hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              {items.map((item) => {
                const unitPrice = item.prices?.[item.weight];
                return (
                  <div
                    key={`${item.id}-${item.weight}`}
                    className="rounded-2xl bg-white border border-gold/45 p-4 sm:p-5 shadow-card flex flex-col sm:flex-row gap-4"
                  >
                    <Link to={`/product/${item.slug}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-28 h-40 sm:h-28 rounded-xl object-cover border border-gold/35"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/product/${item.slug}`}
                            className="font-display text-lg font-bold text-brown hover:text-maroon transition-colors"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-brown-muted">{item.teluguName}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.weight)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 rounded-lg text-brown-soft hover:text-maroon hover:bg-cream transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        {/* Weight Selector */}
                        <div className="flex items-center gap-1.5">
                          {WEIGHT_OPTIONS.map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() => updateWeight(item.id, item.weight, w)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                                item.weight === w
                                  ? 'bg-maroon text-cream border-maroon'
                                  : 'bg-cream-light text-brown border-gold/40 hover:border-maroon/40'
                              }`}
                            >
                              {w}
                            </button>
                          ))}
                        </div>

                        {/* Quantity Controls */}
                        <div className="inline-flex items-center rounded-xl border border-gold/50 bg-cream-light">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.weight, -1)}
                            className="p-2 text-brown hover:text-maroon"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-brown">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.weight, 1)}
                            className="p-2 text-brown hover:text-maroon"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Line Total */}
                        <div className="text-right">
                          <span className="text-sm font-bold text-maroon">
                            {unitPrice !== null && unitPrice !== undefined
                              ? formatINR(unitPrice * item.quantity)
                              : 'Price on Request'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:underline pt-2"
              >
                <ArrowLeft className="w-4 h-4" /> Add More Pickles or Podis
              </Link>
            </section>

            {/* Right: Delivery Form & Order Summary */}
            <section className="lg:col-span-5">
              <form
                onSubmit={handlePlaceOrder}
                className="rounded-3xl bg-white gold-frame p-6 sm:p-7 space-y-5"
              >
                <h2 className="font-display text-2xl font-bold text-maroon">
                  Delivery Details
                </h2>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    value={customer.mobile}
                    onChange={(e) => handleChange('mobile', e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                  />
                  {errors.mobile && <p className="text-xs text-red-700 mt-1">{errors.mobile}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                    Delivery Address *
                  </label>
                  <textarea
                    rows={3}
                    value={customer.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    placeholder="House / Flat No., Building, Street, Landmark"
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                  />
                  {errors.address && <p className="text-xs text-red-700 mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                      City *
                    </label>
                    <input
                      type="text"
                      value={customer.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                    />
                    {errors.city && <p className="text-xs text-red-700 mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                      Pincode
                    </label>
                    <input
                      type="text"
                      value={customer.pincode}
                      onChange={(e) => handleChange('pincode', e.target.value)}
                      placeholder="560001"
                      className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brown-muted mb-1.5">
                    Delivery Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={customer.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    placeholder="Preferred delivery time, spice note, etc."
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light border border-gold/50 text-sm text-brown focus:outline-none focus:border-maroon"
                  />
                </div>

                {/* Totals */}
                <div className="pt-4 border-t border-gold/30 space-y-2 text-sm">
                  <div className="flex justify-between text-brown-muted">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-brown">
                      {hasUnpricedItems && subtotal === 0
                        ? 'To be confirmed'
                        : formatINR(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-brown-muted">
                    <span>Delivery</span>
                    <span className="text-xs font-medium text-brown">
                      Confirmed on WhatsApp
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-maroon pt-2 border-t border-gold/25">
                    <span>Estimated Total</span>
                    <span>
                      {hasUnpricedItems && subtotal === 0
                        ? 'Price on Request'
                        : hasUnpricedItems
                        ? `${formatINR(subtotal)} + unpriced items`
                        : formatINR(subtotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-cream-light border border-gold/45 px-3.5 py-2.5 text-xs text-brown-muted">
                  <Info className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <span>Conditions apply on the delivery charges.</span>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.99]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Place Order on WhatsApp
                </button>

                <p className="text-[11px] text-center text-brown-soft flex items-center justify-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-maroon" />
                  Direct WhatsApp order to {BRAND_INFO.phoneDisplay} ({BRAND_INFO.location})
                </p>

                {orderSubmittedUrl && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-600/30 p-3.5 text-xs text-emerald-900 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">WhatsApp order message generated!</p>
                      <a
                        href={orderSubmittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold inline-block mt-1"
                      >
                        Click here if WhatsApp didn&apos;t open automatically →
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
