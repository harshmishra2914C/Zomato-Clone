import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, MapPin, ChevronRight, Tag, Percent, CheckCircle, ArrowLeft } from 'lucide-react';
import CartItem from '../components/CartItem';

export default function Cart() {
  const { cart, getCartTotal, placeOrder } = useApp();
  const navigate = useNavigate();
  const [address, setAddress] = useState('123 Main Street, Banjara Hills, Hyderabad');
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [placingOrder, setPlacingOrder] = useState(false);

  if (cart.length === 0 && !showOrderSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md animate-scale-in">
          <div className="w-28 h-28 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-14 h-14 text-red-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Add items from a restaurant to get started</p>
          <Link to="/" className="btn-brand px-8 py-3 inline-flex items-center gap-2">
            Discover Restaurants <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    );
  }

  if (showOrderSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md animate-scale-in">
          <div className="w-28 h-28 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <CheckCircle className="w-14 h-14 text-green-500" style={{ animation: 'bounceIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Order Placed! 🎉
          </h2>
          <p className="text-gray-500 mb-2">Your order has been confirmed and is being prepared.</p>
          <p className="text-sm text-gray-400 mb-8">Estimated delivery: 30–45 mins</p>
          <Link to="/orders" className="btn-brand px-8 py-3 inline-flex items-center gap-2">
            Track Your Order
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const deliveryFee = 40;
  const taxes = Math.round(subtotal * 0.05);
  const discount = appliedPromo ? 100 : 0;
  const total = subtotal + deliveryFee + taxes - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'ZOMATO100') {
      setAppliedPromo('ZOMATO100');
      setPromoCode('');
    }
  };

  const handlePlaceOrder = async () => {
    setPlacingOrder(true);
    try {
      const paymentData = await placeOrder(address);
      if (paymentData?.payment) {
        navigate('/payment', { state: { paymentData, address } });
        return;
      }
      setShowOrderSuccess(true);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Unable to place order');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Delivery Address */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-red-500" />
                </div>
                Delivery Address
              </h3>
              <button
                onClick={() => setShowAddressModal(true)}
                className="w-full flex items-center justify-between p-3 border-2 border-dashed border-gray-200 rounded-xl hover:border-red-300 hover:bg-red-50/50 transition-all group"
              >
                <div className="text-left">
                  <p className="text-xs text-gray-400 font-medium">Delivering to</p>
                  <p className="text-gray-800 font-semibold text-sm mt-0.5">{address}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">{cart[0].restaurantName}</h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">{cart.length} item{cart.length > 1 ? 's' : ''}</span>
              </div>
              <div>
                {cart.map((item) => (
                  <CartItem key={item.menuItem.id} item={item} />
                ))}
              </div>
              <Link to={`/restaurant/${cart[0]?.restaurantId}`} className="mt-4 flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-semibold">
                + Add more items
              </Link>
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Tag className="w-4 h-4 text-amber-600" />
                </div>
                Promo Code
              </h3>
              {appliedPromo ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
                  <div>
                    <p className="font-bold text-sm">🎉 {appliedPromo} applied!</p>
                    <p className="text-xs text-green-600">You saved ₹100</p>
                  </div>
                  <button onClick={() => setAppliedPromo(null)} className="text-red-500 text-xs font-semibold hover:text-red-700">Remove</button>
                </div>
              ) : (
                <div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
                      placeholder="Enter promo code"
                      className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-red-500 text-sm font-medium tracking-widest transition-colors"
                    />
                    <button onClick={handleApplyPromo} className="btn-brand px-5 py-2.5 text-sm rounded-xl">Apply</button>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">💡 Try <span className="font-bold text-gray-600">ZOMATO100</span> for ₹100 off</p>
                </div>
              )}
            </div>

            {/* Tip */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Percent className="w-4 h-4 text-purple-600" />
                </div>
                Tip your delivery partner
              </h3>
              <div className="flex gap-2">
                {['₹10', '₹20', '₹50', '₹100'].map((tip) => (
                  <button key={tip} className="px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50 transition-all">
                    {tip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 sticky top-24">
              <h3 className="font-extrabold text-gray-900 mb-5 text-lg">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="font-semibold text-gray-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-gray-900">₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxes & Charges (5%)</span>
                  <span className="font-semibold text-gray-900">₹{taxes}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span>Promo Discount</span>
                    <span className="font-bold">−₹{discount}</span>
                  </div>
                )}
                <div className="h-px bg-gray-100 my-1" />
                <div className="flex justify-between text-base font-extrabold">
                  <span className="text-gray-900">Total</span>
                  <span className="gradient-text text-lg">₹{total}</span>
                </div>
              </div>

              {/* Savings */}
              {appliedPromo && (
                <div className="mt-3 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 text-green-700 text-sm font-medium">
                  🎉 You're saving ₹{discount} on this order!
                </div>
              )}

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className="w-full btn-brand py-4 mt-6 flex items-center justify-center gap-2 text-base disabled:opacity-60 disabled:cursor-not-allowed animate-pulse-glow"
              >
                {placingOrder
                  ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                  : '🚀 Place Order'
                }
              </button>

              <p className="text-xs text-gray-400 text-center mt-4">
                By placing your order, you agree to our{' '}
                <Link to="/terms" className="text-red-500 hover:underline">Terms of Service</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4 animate-fade-in" onClick={() => setShowAddressModal(false)}>
          <div className="bg-white rounded-3xl p-6 max-w-md w-full animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Change Delivery Address</h3>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-xl p-3 outline-none focus:border-red-500 resize-none text-sm"
              rows={3}
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowAddressModal(false)} className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 text-gray-700">Cancel</button>
              <button onClick={() => setShowAddressModal(false)} className="flex-1 py-3 btn-brand rounded-xl">Save Address</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
