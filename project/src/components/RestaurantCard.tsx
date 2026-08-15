import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, Heart, Zap } from 'lucide-react';
import { Restaurant, useApp } from '../context/AppContext';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const cuisineColors = [
  'bg-red-100 text-red-700',
  'bg-orange-100 text-orange-700',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
];

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const { isFavorite, toggleFavorite } = useApp();
  const favorite = isFavorite(restaurant.id);
  const isFastDelivery = parseInt(restaurant.deliveryTime) <= 25;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-400 card-hover border border-gray-100/60">
      {/* Image */}
      <Link to={`/restaurant/${restaurant.id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Offer badge */}
          {restaurant.offers && restaurant.offers.length > 0 && (
            <div className="absolute bottom-3 left-3">
              <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm">
                {restaurant.offers[0]}
              </span>
            </div>
          )}

          {/* Fast delivery badge */}
          {isFastDelivery && (
            <div className="absolute top-3 left-3">
              <span className="glass text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Zap className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                Fast
              </span>
            </div>
          )}

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(restaurant.id);
            }}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              favorite
                ? 'bg-red-500 text-white scale-110 shadow-brand'
                : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white hover:scale-110'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <Link to={`/restaurant/${restaurant.id}`}>
          <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-red-500 transition-colors leading-tight truncate">
            {restaurant.name}
          </h3>
        </Link>

        {/* Cuisine tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {restaurant.cuisine.slice(0, 3).map((c, i) => (
            <span key={c} className={`text-xs font-medium px-2 py-0.5 rounded-full ${cuisineColors[i % cuisineColors.length]}`}>
              {c}
            </span>
          ))}
        </div>

        {/* Meta row */}
        <div className="flex items-center justify-between text-sm border-t border-gray-100 pt-3">
          <div className="flex items-center gap-1 bg-green-500 text-white px-2.5 py-1 rounded-lg font-semibold text-xs">
            <Star className="w-3 h-3 fill-current" />
            {restaurant.rating}
          </div>
          <div className="flex items-center text-gray-500 gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span className="font-medium">{restaurant.deliveryTime}</span>
          </div>
          <div className="text-gray-500 font-medium text-xs">{restaurant.priceRange}</div>
        </div>

        {/* Address */}
        <div className="flex items-center mt-2.5 text-gray-400 text-xs">
          <MapPin className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
          <span className="truncate">{restaurant.address}</span>
        </div>
      </div>
    </div>
  );
}
