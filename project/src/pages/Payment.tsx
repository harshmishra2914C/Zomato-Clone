import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, CreditCard, MapPin, CheckCircle2, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

interface PaymentPayload {
  key: string;
  amount: number;
  currency: string;
  orderId: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
}

interface OrderState {
  id?: string;
  restaurantName?: string;
  total?: number;
  status?: string;
  date?: string;
  address?: string;
  paymentMode?: string;
  payment?: PaymentPayload;
}

interface PaymentLocationState {
  paymentData?: OrderState;
  address?: string;
}

const API_URL = 'https://zomato-clone-backend-nx0j.onrender.com/api';

export default function Payment() {
  const { clearCart } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as PaymentLocationState | null;
  const paymentData = state?.paymentData;
  const [checkoutOpened, setCheckoutOpened] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const loadRazorpayScript = () => {
    return new Promise<boolean>((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const confirmPayment = async (response: any) => {
    setIsProcessing(true);
    setCheckoutError(null);

    try {
      const res = await fetch(`${API_URL}/orders/payment/confirm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
        },
        body: JSON.stringify({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
          orderId: paymentData?.id,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Payment confirmation failed');

      clearCart();
      navigate('/orders', { replace: true });
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : 'Payment verification failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const openRazorpayCheckout = async () => {
    if (!paymentData?.payment) {
      setCheckoutError('Payment details are unavailable.');
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded) {
      setCheckoutError('Unable to load payment gateway. Please try again.');
      return;
    }

    setCheckoutOpened(true);

    const options = {
      key: paymentData.payment.key,
      amount: paymentData.payment.amount,
      currency: paymentData.payment.currency,
      name: paymentData.payment.name,
      description: paymentData.payment.description,
      order_id: paymentData.payment.orderId?.startsWith('order_') ? paymentData.payment.orderId : undefined,
      prefill: paymentData.payment.prefill,
      notes: { orderNumber: paymentData.id },
      theme: { color: '#e23744' },
      handler: (response: any) => confirmPayment(response),
      modal: { ondismiss: () => setCheckoutError('Payment was cancelled. You can retry below.') },
    };

    const Razorpay = (window as any).Razorpay;
    const rzp = new Razorpay(options);
    rzp.open();
  };

  useEffect(() => {
    if (!paymentData) navigate('/cart', { replace: true });
  }, [navigate, paymentData]);

  useEffect(() => {
    if (paymentData?.payment && !checkoutOpened && !checkoutError) {
      openRazorpayCheckout();
    }
  }, [paymentData, checkoutOpened, checkoutError]);

  if (!paymentData) return null;

  const payment = paymentData.payment;
  const orderId = paymentData.id || payment?.orderId || 'N/A';
  const totalAmount = paymentData.total ?? (payment?.amount ? Math.round(payment.amount / 100) : 0);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </button>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-card border border-gray-100 animate-scale-in">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8 pb-6 border-b border-gray-100">
            <div>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Order ID</p>
              <h1 className="text-2xl font-extrabold text-gray-900">{orderId}</h1>
            </div>
            <div className="rounded-2xl bg-blue-50 px-5 py-3 flex items-center gap-3 border border-blue-100">
              <CreditCard className="w-6 h-6 text-blue-500" />
              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Payment Mode</p>
                <p className="font-extrabold text-blue-900">{paymentData.paymentMode || 'ONLINE'}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Left: Info */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-gray-100 p-5 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="font-bold text-gray-900">Delivery Address</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed ml-8">{paymentData.address || state?.address || 'No address provided'}</p>
              </div>

              <div className="rounded-2xl border border-gray-100 p-5 bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className="font-bold text-gray-900">Order Date</span>
                </div>
                <p className="text-gray-600 text-sm ml-8">{paymentData.date || 'Today'}</p>
              </div>

              <div className="flex items-start gap-3 mt-4 text-sm text-gray-500 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-green-500 flex-shrink-0" />
                <p>Payments are 100% secure and encrypted. We do not store your card details.</p>
              </div>
            </div>

            {/* Right: Payment Action */}
            <div className="rounded-3xl border border-gray-100 p-6 bg-white shadow-card-hover relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="flex items-center justify-between mb-6 pt-2">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Paying to</p>
                  <p className="font-extrabold text-gray-900 text-lg">{paymentData.restaurantName || 'Zomato Partner'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Amount</p>
                  <div className="flex items-center gap-1 text-gray-900 font-extrabold text-2xl">
                    <span>₹</span>
                    <span>{totalAmount}</span>
                  </div>
                </div>
              </div>

              {checkoutError && (
                <div className="rounded-2xl bg-red-50 p-4 border border-red-200 mb-6 flex gap-3 animate-fade-in">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-red-800 text-sm">{checkoutError}</p>
                    <p className="text-xs text-red-600 mt-1">Click Retry to open the payment gateway again.</p>
                  </div>
                </div>
              )}

              {payment ? (
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">Gateway</span>
                    <span className="text-sm font-semibold text-gray-900">{payment.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-500">Reference</span>
                    <span className="text-sm font-medium text-gray-900 font-mono">{payment.orderId}</span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-yellow-50 p-4 border border-yellow-200 text-yellow-800 text-sm font-medium mb-6">
                  Payment details are not available. Return to the cart and try again.
                </div>
              )}

              <div className="mt-auto flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => openRazorpayCheckout()}
                  disabled={isProcessing}
                  className="w-full btn-brand py-4 flex items-center justify-center gap-2 text-base shadow-brand disabled:opacity-50 disabled:cursor-not-allowed disabled:animate-none animate-pulse-glow"
                >
                  {isProcessing ? (
                    <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                  ) : (
                    'Complete Payment'
                  )}
                </button>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/orders')}
                    className="flex-1 rounded-2xl bg-white border-2 border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    View Orders
                  </button>
                  <Link
                    to="/cart"
                    className="flex-1 flex justify-center rounded-2xl bg-white border-2 border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
