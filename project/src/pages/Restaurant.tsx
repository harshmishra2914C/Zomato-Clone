import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, Heart, ChevronLeft, Share2, Clock, DollarSign } from 'lucide-react';
import MenuItemCard from '../components/MenuItemCard';
import { Restaurant as RestaurantType, sampleRestaurants, useApp } from '../context/AppContext';
import { useEffect, useState } from 'react';
import { fetchRestaurants, restaurantsToList } from '../lib/api';

function MenuSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100">
          <div className="flex-1 space-y-3">
            <div className="skeleton h-5 w-3/4" />
            <div className="skeleton h-3 w-1/2" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-8 w-20" />
          </div>
          <div className="skeleton w-28 h-28 rounded-xl flex-shrink-0" />
        </div>
      ))}
    </div>
  );
}

export default function Restaurant() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite, cart } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [restaurants, setRestaurants] = useState<RestaurantType[]>(sampleRestaurants);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBackendMenu() {
      try {
        const apiRestaurants = await fetchRestaurants();
        const backendRestaurants = restaurantsToList(apiRestaurants);
        setRestaurants(backendRestaurants.length > 0 ? [...backendRestaurants, ...sampleRestaurants] : sampleRestaurants);
      } catch {
        setRestaurants(sampleRestaurants);
      } finally {
        setLoading(false);
      }
    }
    loadBackendMenu();
  }, []);

  const restaurant = restaurants.find((r) => String(r.id) === String(id));

  if (!loading && !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <div className="text-center animate-scale-in">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Restaurant not found</h2>
          <p className="text-gray-500 mb-6">This restaurant may have moved or closed.</p>
          <Link to="/" className="btn-brand px-6 py-3 inline-block">Go back home</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <div className="skeleton h-72" />
        <div className="max-w-4xl mx-auto px-4 py-6">
          <MenuSkeleton />
        </div>
      </div>
    );
  }

  const favorite = isFavorite(restaurant!.id);
  const categories = ['All', ...new Set(restaurant!.menu.map((item) => item.category))];
  const filteredMenu = activeCategory === 'All' ? restaurant!.menu : restaurant!.menu.filter((item) => item.category === activeCategory);
  const currentRestaurantItems = cart.filter((item) => item.restaurantId === restaurant!.id);
  const currentRestaurantTotal = currentRestaurantItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={restaurant!.image}
          alt={restaurant!.name}
          className="w-full h-full object-cover"
          style={{ animation: 'float 10s ease-in-out infinite' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        {/* Back + Actions */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <Link to="/" className="glass-white p-2.5 rounded-full hover:bg-white transition-colors shadow-md">
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </Link>
          <div className="flex gap-2">
            <button
              onClick={() => toggleFavorite(restaurant!.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                favorite ? 'bg-red-500 text-white scale-110' : 'glass-white text-gray-700 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
            </button>
            <button className="glass-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md">
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Restaurant Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-5 text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {restaurant!.name}
          </h1>
          <p className="text-gray-300 text-sm mb-3">{restaurant!.cuisine.join(' • ')}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-1 bg-green-500 text-white px-2.5 py-1 rounded-lg font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              {restaurant!.rating}
            </div>
            <span className="glass px-3 py-1 rounded-lg flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-yellow-400" />
              {restaurant!.deliveryTime}
            </span>
            <span className="glass px-3 py-1 rounded-lg flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-green-400" />
              {restaurant!.priceRange}
            </span>
          </div>
        </div>
      </div>

      {/* Offers strip */}
      {restaurant!.offers && restaurant!.offers.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
          <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap gap-2">
            {restaurant!.offers.map((offer, index) => (
              <span key={index} className="bg-white text-blue-700 border border-blue-200 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm">
                🏷️ {offer}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Address bar */}
      <div className="bg-white border-b shadow-sm sticky top-16 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center text-gray-600 text-sm">
          <MapPin className="w-4 h-4 mr-1.5 text-red-500 flex-shrink-0" />
          <span className="truncate">{restaurant!.address}</span>
          <span className="mx-3 text-gray-200">|</span>
          <span className="text-gray-500 flex-shrink-0">{restaurant!.distance}</span>
        </div>
      </div>

      {/* Category tabs */}
      <div className="bg-white border-b shadow-sm sticky top-28 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap font-semibold text-sm transition-all duration-200 flex-shrink-0 ${
                  activeCategory === category
                    ? 'bg-red-500 text-white shadow-brand'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h2 className="text-xl font-extrabold text-gray-900 mb-4">
          {activeCategory === 'All' ? '🍴 Full Menu' : `${activeCategory}`}
          <span className="text-sm font-normal text-gray-400 ml-2">({filteredMenu.length} items)</span>
        </h2>
        <div className="space-y-3">
          {filteredMenu.map((item, i) => (
            <div key={item.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.04}s` }}>
              <MenuItemCard item={item} restaurantId={restaurant!.id} restaurantName={restaurant!.name} />
            </div>
          ))}
        </div>
      </div>

      {/* Cart Footer */}
      {currentRestaurantItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 bg-white/80 backdrop-blur-lg border-t border-gray-200">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/cart"
              className="flex items-center justify-between bg-gradient-to-r from-red-500 to-orange-500 text-white px-5 py-4 rounded-2xl hover:from-red-600 hover:to-orange-600 transition-all shadow-brand animate-bounce-in"
            >
              <div className="flex items-center gap-3">
                <span className="bg-white/20 px-3 py-1 rounded-xl font-extrabold">
                  {currentRestaurantItems.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
                <span className="font-bold">View Cart</span>
              </div>
              <span className="font-extrabold text-lg">₹{currentRestaurantTotal}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
