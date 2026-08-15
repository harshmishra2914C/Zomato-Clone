import { Link } from 'react-router-dom';
import { Heart, Search, ArrowRight } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import { sampleRestaurants, useApp } from '../context/AppContext';

export default function Favorites() {
  const { favorites } = useApp();
  const favoriteRestaurants = sampleRestaurants.filter((r) => favorites.includes(r.id));

  if (favoriteRestaurants.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="text-center max-w-md animate-scale-in">
          <div className="w-28 h-28 bg-gradient-to-br from-red-50 to-pink-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Heart className="w-14 h-14 text-red-400 animate-pulse-glow rounded-full" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
            No favorites yet
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Start exploring and save your favorite restaurants for quick access. Your curated list of top spots will appear right here.
          </p>
          <Link
            to="/search"
            className="btn-brand px-8 py-3.5 inline-flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Explore Restaurants <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Your Favorites
            </h1>
            <p className="text-gray-500 text-sm mt-1">Places you love the most</p>
          </div>
          <span className="bg-red-100 text-red-600 text-sm font-bold px-3 py-1 rounded-full">
            {favoriteRestaurants.length} saved
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteRestaurants.map((restaurant, i) => (
            <div key={restaurant.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <RestaurantCard restaurant={restaurant} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
