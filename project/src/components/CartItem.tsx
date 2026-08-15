import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType, useApp } from '../context/AppContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useApp();

  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0 group">
      {/* Image */}
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
        <img
          src={item.menuItem.image}
          alt={item.menuItem.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 text-sm truncate">{item.menuItem.name}</h4>
        <p className="text-gray-500 text-xs mt-0.5">₹{item.menuItem.price} each</p>
        <p className="text-red-500 font-bold text-sm mt-0.5">
          ₹{(item.menuItem.price * item.quantity).toFixed(0)}
        </p>
      </div>

      {/* Quantity Stepper */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
          className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all duration-200"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-8 text-center font-bold text-gray-900 text-sm">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
          className="w-8 h-8 rounded-lg bg-green-50 text-green-600 hover:bg-green-500 hover:text-white flex items-center justify-center transition-all duration-200"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Delete */}
      <button
        onClick={() => removeFromCart(item.menuItem.id)}
        className="w-8 h-8 rounded-lg bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-all duration-200 ml-1"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
