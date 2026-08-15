import { Link } from 'react-router-dom';
import { Package, ChefHat, Truck, CheckCircle, Clock, RotateCcw, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';

const statusConfig = {
  preparing: {
    icon: ChefHat,
    label: 'Preparing',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    step: 1,
  },
  'on-the-way': {
    icon: Truck,
    label: 'On the Way',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    step: 2,
  },
  delivered: {
    icon: CheckCircle,
    label: 'Delivered',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    step: 3,
  },
};

const steps = [
  { label: 'Order Placed', icon: Package },
  { label: 'Preparing', icon: ChefHat },
  { label: 'On the Way', icon: Truck },
  { label: 'Delivered', icon: CheckCircle },
];

function OrderTracker({ status }: { status: 'preparing' | 'on-the-way' | 'delivered' }) {
  const stepIndex = status === 'preparing' ? 1 : status === 'on-the-way' ? 2 : 3;

  return (
    <div className="relative flex items-center justify-between mt-4 mb-2">
      {steps.map((step, i) => {
        const done = i < stepIndex;
        const active = i === stepIndex;
        const Icon = step.icon;
        return (
          <div key={step.label} className="flex flex-col items-center relative z-10" style={{ flex: 1 }}>
            {i < steps.length - 1 && (
              <div className="absolute top-4 left-1/2 w-full h-0.5 z-0" style={{ background: i < stepIndex ? 'linear-gradient(90deg, #22c55e, #16a34a)' : '#e5e7eb' }} />
            )}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-500 ${
              done ? 'step-done' : active ? 'step-active' : 'step-pending'
            }`}>
              <Icon className="w-4 h-4" />
            </div>
            <span className={`text-xs font-medium mt-1.5 text-center leading-tight ${
              done ? 'text-green-600' : active ? 'text-red-500 font-bold' : 'text-gray-400'
            }`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function Orders() {
  const { orders } = useApp();

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md animate-scale-in">
          <div className="w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-14 h-14 text-gray-400" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't placed any orders. Discover great food nearby!</p>
          <Link to="/" className="btn-brand px-8 py-3 inline-block">
            Order Now 🍕
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Your Orders
          </h1>
          <span className="bg-red-100 text-red-600 text-sm font-semibold px-3 py-1 rounded-full">
            {orders.length} order{orders.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const config = statusConfig[order.status];
            const StatusIcon = config.icon;
            const isActive = order.status !== 'delivered';

            return (
              <div key={order.id} className={`bg-white rounded-2xl p-5 shadow-card border ${isActive ? 'border-red-100' : 'border-gray-100'} transition-all hover:shadow-card-hover`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{order.restaurantName}</h3>
                    <p className="text-gray-400 text-xs font-mono mt-0.5">{order.id}</p>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${config.bg} ${config.border}`}>
                    <StatusIcon className={`w-3.5 h-3.5 ${config.color} ${isActive && order.status === 'on-the-way' ? 'animate-bounce' : ''}`} />
                    <span className={`text-xs font-bold ${config.color}`}>{config.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 bg-current rounded-full animate-pulse ml-0.5" style={{ color: config.color.replace('text-', '') }} />}
                  </div>
                </div>

                {/* Items */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {order.items.map((item, index) => (
                    <span key={index} className="text-gray-600 text-sm bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                      {item.quantity}× {item.name}
                    </span>
                  ))}
                </div>

                {/* Order info */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{order.date}</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full" />
                  <span className="font-bold text-gray-900 text-base">₹{order.total}</span>
                </div>

                {/* Progress tracker */}
                <OrderTracker status={order.status} />

                {/* Actions */}
                <div className="flex gap-3 mt-5 pt-4 border-t border-gray-100">
                  <button className="flex-1 py-2.5 border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 text-gray-700 text-sm flex items-center justify-center gap-2 transition-colors">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                  <button className="flex-1 py-2.5 btn-brand rounded-xl text-sm flex items-center justify-center gap-2">
                    <RotateCcw className="w-4 h-4" />
                    Reorder
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
