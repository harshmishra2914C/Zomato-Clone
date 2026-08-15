import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X, SlidersHorizontal, TrendingUp } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import { Restaurant, sampleRestaurants } from '../context/AppContext';
import { fetchRestaurants, restaurantsToList } from '../lib/api';

const filterOptions = [
  { id: 'rating4', label: '⭐ Rating 4.0+' },
  { id: 'fastDelivery', label: '⚡ Fast Delivery' },
  { id: 'veg', label: '🥬 Pure Veg' },
  { id: 'offers', label: '🎁 Offers' },
  { id: 'price300', label: '💰 ₹300–₹400' },
];

const sortOptions = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'deliveryTime', label: 'Delivery Time' },
  { id: 'rating', label: 'Rating' },
  { id: 'priceLowHigh', label: 'Cost: Low to High' },
  { id: 'priceHighLow', label: 'Cost: High to Low' },
];

const trendingSearches = ['Biryani', 'Pizza', 'Burgers', 'Sushi', 'Desserts', 'Chinese'];

function RestaurantSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
      <div className="skeleton h-48 w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="flex gap-2">
          <div className="skeleton h-6 w-12" />
          <div className="skeleton h-6 w-20" />
        </div>
      </div>
    </div>
  );
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || searchParams.get('category') || '');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [activeSort, setActiveSort] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(sampleRestaurants);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || searchParams.get('category') || '');
  }, [searchParams]);

  useEffect(() => {
    async function load() {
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
    load();
  }, []);

  const toggleFilter = (id: string) =>
    setActiveFilters((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) setSearchParams({ q: searchQuery });
  };

  const clearFilters = () => {
    setActiveFilters([]);
    setSearchQuery('');
    setSearchParams({});
  };

  let filteredRestaurants = restaurants;

  if (searchQuery) {
    filteredRestaurants = filteredRestaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        r.menu.some((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.category.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }
  if (activeFilters.includes('rating4')) filteredRestaurants = filteredRestaurants.filter((r) => r.rating >= 4.0);
  if (activeFilters.includes('fastDelivery')) filteredRestaurants = filteredRestaurants.filter((r) => parseInt(r.deliveryTime) <= 25);
  if (activeFilters.includes('offers')) filteredRestaurants = filteredRestaurants.filter((r) => r.offers && r.offers.length > 0);

  switch (activeSort) {
    case 'deliveryTime': filteredRestaurants = [...filteredRestaurants].sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime)); break;
    case 'rating': filteredRestaurants = [...filteredRestaurants].sort((a, b) => b.rating - a.rating); break;
    case 'priceLowHigh': filteredRestaurants = [...filteredRestaurants].sort((a, b) => parseInt(a.priceRange.replace(/[^0-9]/g, '')) - parseInt(b.priceRange.replace(/[^0-9]/g, ''))); break;
    case 'priceHighLow': filteredRestaurants = [...filteredRestaurants].sort((a, b) => parseInt(b.priceRange.replace(/[^0-9]/g, '')) - parseInt(a.priceRange.replace(/[^0-9]/g, ''))); break;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Search Header */}
      <div className="bg-white shadow-sm sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for restaurants, cuisine or a dish..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl outline-none focus:border-red-500 transition-colors bg-gray-50 focus:bg-white"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button type="submit" className="btn-brand px-6 py-3 rounded-xl">
              Search
            </button>
          </form>
        </div>

        {/* Filter Chips */}
        <div className="border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 border-2 rounded-xl whitespace-nowrap font-semibold text-sm flex-shrink-0 transition-all ${
                  showFilters ? 'border-red-500 text-red-500 bg-red-50' : 'border-gray-200 text-gray-600 hover:border-red-300'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
              </button>

              <div className="w-px h-6 bg-gray-200 flex-shrink-0" />

              <div className="flex gap-2">
                {filterOptions.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => toggleFilter(filter.id)}
                    className={`px-4 py-2 rounded-xl whitespace-nowrap font-medium text-sm transition-all duration-200 flex-shrink-0 ${
                      activeFilters.includes(filter.id)
                        ? 'bg-red-500 text-white shadow-brand'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {(activeFilters.length > 0 || searchQuery) && (
                <button onClick={clearFilters} className="flex items-center gap-1 text-red-500 hover:text-red-700 whitespace-nowrap text-sm font-medium flex-shrink-0">
                  <X className="w-4 h-4" />
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Trending (when no search) */}
        {!searchQuery && !loading && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-red-500" />
              <h2 className="font-bold text-gray-900">Trending Searches</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((q) => (
                <button
                  key={q}
                  onClick={() => { setSearchQuery(q); setSearchParams({ q }); }}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-red-400 hover:text-red-500 transition-all shadow-sm hover:shadow-md"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">
              {searchQuery ? `Results for "${searchQuery}"` : 'All Restaurants'}
            </h1>
            {!loading && (
              <p className="text-gray-500 text-sm mt-0.5">{filteredRestaurants.length} restaurants found</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm">Sort by:</span>
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="border-2 border-gray-200 rounded-xl outline-none text-gray-700 font-semibold bg-white px-3 py-1.5 text-sm focus:border-red-500 cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => <RestaurantSkeleton key={n} />)}
          </div>
        ) : filteredRestaurants.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchIcon className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-500 mb-6">Try a different search or clear the filters</p>
            <button onClick={clearFilters} className="btn-brand px-8 py-3">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant, i) => (
              <div key={restaurant.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.04}s` }}>
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center" onClick={() => setShowFilters(false)}>
          <div className="bg-white rounded-t-3xl p-6 w-full max-w-lg animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-900">Sort & Filter</h3>
              <button onClick={() => setShowFilters(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">Sort By</h4>
                <div className="grid grid-cols-2 gap-2">
                  {sortOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setActiveSort(option.id)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeSort === option.id ? 'bg-red-500 text-white shadow-brand' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={() => setShowFilters(false)} className="w-full btn-brand py-3">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
