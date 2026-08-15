import { Plus, Minus, Star, Leaf, Flame } from 'lucide-react';
import { MenuItem, useApp } from '../context/AppContext';

interface MenuItemCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}

export default function MenuItemCard({ item, restaurantId, restaurantName }: MenuItemCardProps) {
  const { cart, addToCart, updateQuantity } = useApp();
  const cartItem = cart.find((ci) => ci.menuItem.id === item.id);

  return (
    <div className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-red-100 hover:shadow-card transition-all duration-300 group">
      {/* Left: Info */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        {/* Veg/non-veg indicator */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className={`w-5 h-5 border-2 rounded-sm flex items-center justify-center flex-shrink-0 ${
                item.isVeg ? 'border-green-600 bg-green-50' : 'border-red-600 bg-red-50'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
            </span>
            {item.isBestseller && (
              <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Flame className="w-3 h-3" />
                Bestseller
              </span>
            )}
          </div>

          <h4 className="font-bold text-gray-900 text-base leading-tight mb-1 line-clamp-1">
            {item.name}
          </h4>

          {/* Ratings */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center gap-1 text-amber-500">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} className="w-3 h-3 fill-current" />
              ))}
              <Star className="w-3 h-3 fill-amber-200 text-amber-300" />
            </div>
            <span className="text-xs text-gray-400 font-medium">4.2 (120)</span>
          </div>

          <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{item.description}</p>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-extrabold text-gray-900 text-lg">₹{item.price}</span>
          </div>

          {!cartItem ? (
            <button
              onClick={() => addToCart(item, restaurantId, restaurantName)}
              className="px-5 py-2 bg-white border-2 border-green-500 text-green-600 font-bold rounded-xl hover:bg-green-500 hover:text-white transition-all duration-200 text-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              ADD +
            </button>
          ) : (
            <div className="flex items-center bg-green-500 text-white rounded-xl overflow-hidden shadow-md">
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity - 1)}
                className="w-9 h-9 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 font-bold text-sm min-w-[2rem] text-center">{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity + 1)}
                className="w-9 h-9 flex items-center justify-center hover:bg-green-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right: Image */}
      <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {item.isVeg && (
          <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
            <Leaf className="w-3 h-3 text-green-600 fill-green-600" />
          </div>
        )}
      </div>
    </div>
  );
}
