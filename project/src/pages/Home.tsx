import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, ChevronRight, Zap, Star, TrendingUp, Award } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import RestaurantCard from '../components/RestaurantCard';
import { Restaurant, sampleRestaurants } from '../context/AppContext';
import { fetchCategories, fetchRestaurants, restaurantsToList } from '../lib/api';

const fallbackCategories = [
  { name: 'Biryani', image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=150', count: 254 },
  { name: 'Pizza', image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=150', count: 187 },
  { name: 'Burgers', image: 'https://images.pexels.com/photos/1633565/pexels-photo-1633565.jpeg?auto=compress&cs=tinysrgb&w=150', count: 143 },
  { name: 'Chinese', image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=150', count: 221 },
  { name: 'North Indian', image: 'https://images.pexels.com/photos/5408352/pexels-photo-5408352.jpeg?auto=compress&cs=tinysrgb&w=150', count: 312 },
  { name: 'South Indian', image: 'https://images.pexels.com/photos/3014562/pexels-photo-3014562.jpeg?auto=compress&cs=tinysrgb&w=150', count: 178 },
  { name: 'Desserts', image: 'https://images.pexels.com/photos/5408352/pexels-photo-5408352.jpeg?auto=compress&cs=tinysrgb&w=150', count: 89 },
  { name: 'Beverages', image: 'https://images.pexels.com/photos/3014562/pexels-photo-3014562.jpeg?auto=compress&cs=tinysrgb&w=150', count: 156 },
];

const collections = [
  { title: 'Best Biryani Places', count: '23 Places', image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600', tag: 'Trending' },
  { title: 'Top Pizza Places', count: '19 Places', image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=600', tag: 'Popular' },
  { title: 'Trending Cafes', count: '31 Places', image: 'https://images.pexels.com/photos/3014562/pexels-photo-3014562.jpeg?auto=compress&cs=tinysrgb&w=600', tag: 'New' },
  { title: 'Late Night Cravings', count: '17 Places', image: 'https://images.pexels.com/photos/1633565/pexels-photo-1633565.jpeg?auto=compress&cs=tinysrgb&w=600', tag: 'Open Now' },
];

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
          <div className="skeleton h-6 w-16" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Hyderabad');
  const [homeCategories, setHomeCategories] = useState(fallbackCategories);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(sampleRestaurants);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadBackendMenu() {
      try {
        const [apiCategories, apiRestaurants] = await Promise.all([fetchCategories(), fetchRestaurants()]);
        setHomeCategories(
          apiCategories.filter((c) => c.active).map((c) => ({
            name: c.name,
            image: c.image || 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=150',
            count: c.items,
          }))
        );
        const backendRestaurants = restaurantsToList(apiRestaurants);
        setRestaurants(backendRestaurants.length > 0 ? [...backendRestaurants, ...sampleRestaurants] : sampleRestaurants);
      } catch {
        setHomeCategories(fallbackCategories);
        setRestaurants(sampleRestaurants);
      } finally {
        setLoading(false);
      }
    }
    loadBackendMenu();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-[600px] md:h-[680px] overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Food"
            className="w-full h-full object-cover scale-105"
            style={{ animation: 'float 8s ease-in-out infinite' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 opacity-30" style={{
            background: 'radial-gradient(ellipse at 70% 50%, rgba(226,55,68,0.4) 0%, transparent 60%)',
          }} />
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 pt-16">
          {/* Badge */}
          <div className="flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="text-white text-sm font-medium">1000+ restaurants delivering near you</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white text-center mb-3 leading-tight animate-slide-up" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Discover the <span className="gradient-text">Best Food</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light animate-slide-up text-center" style={{ animationDelay: '0.1s' }}>
            Order from your favourite restaurants in minutes
          </p>

          {/* Search Box */}
          <form
            onSubmit={handleSearch}
            className="w-full max-w-3xl glass-white rounded-2xl shadow-2xl p-3 flex flex-col md:flex-row gap-3 animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex items-center gap-2 md:border-r md:border-gray-200 md:pr-4 flex-1 md:flex-none">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full outline-none text-gray-800 font-medium bg-transparent placeholder-gray-400 text-sm md:w-40"
                placeholder="Your location"
              />
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full outline-none text-gray-700 bg-transparent placeholder-gray-400"
                placeholder="Search restaurant, cuisine or dish..."
              />
              <button
                type="submit"
                className="btn-brand px-6 py-2.5 text-sm rounded-xl flex-shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick search chips */}
          <div className="flex flex-wrap gap-2 mt-5 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            {['Biryani', 'Pizza', 'Burgers', 'Chinese', 'Desserts'].map((q) => (
              <button
                key={q}
                onClick={() => navigate(`/search?q=${q}`)}
                className="glass text-white text-xs font-medium px-4 py-1.5 rounded-full hover:bg-white/25 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 20C1440 20 1200 80 720 80C240 80 0 20 0 20L0 80Z" fill="#f8f8f8" />
          </svg>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-white py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Star, label: 'Restaurants', value: '1,000+', color: 'text-amber-500', bg: 'bg-amber-50' },
              { icon: Zap, label: 'Avg Delivery', value: '28 mins', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: Award, label: 'Happy Users', value: '50K+', color: 'text-green-500', bg: 'bg-green-50' },
              { icon: TrendingUp, label: 'Daily Orders', value: '5K+', color: 'text-red-500', bg: 'bg-red-50' },
            ].map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-xl leading-tight">{value}</p>
                  <p className="text-gray-500 text-xs">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>What's on your mind?</h2>
              <p className="text-gray-500 text-sm mt-1">Explore by category</p>
            </div>
            <Link to="/search" className="flex items-center gap-1 text-red-500 hover:text-red-600 font-semibold text-sm group">
              See all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
            {homeCategories.map((category, i) => (
              <div key={category.name} className="flex-shrink-0 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Links ── */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
            What would you like to do?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Order Online',
                desc: 'Get your favourite food delivered to your doorstep in minutes.',
                gradient: 'from-red-500 to-orange-500',
                light: 'text-red-100',
                btnClass: 'text-red-500',
                to: '/search',
                label: 'Order Now',
              },
              {
                title: 'Dining Out',
                desc: 'Explore the best restaurants for premium dine-in experiences.',
                gradient: 'from-emerald-500 to-teal-500',
                light: 'text-emerald-100',
                btnClass: 'text-emerald-500',
                to: '/search',
                label: 'Explore',
              },
              {
                title: 'Offers & Deals',
                desc: 'Discover amazing discounts on food delivery near you.',
                gradient: 'from-amber-400 to-orange-500',
                light: 'text-amber-100',
                btnClass: 'text-amber-500',
                to: '/search',
                label: 'View Offers',
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-7 text-white shadow-lg hover:shadow-xl transition-all duration-300 card-hover`}
              >
                <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                <p className={`${card.light} mb-5 text-sm leading-relaxed`}>{card.desc}</p>
                <Link
                  to={card.to}
                  className={`inline-block bg-white ${card.btnClass} px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm text-sm`}
                >
                  {card.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Restaurants ── */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Top Restaurants Near You
              </h2>
              <p className="text-gray-500 text-sm mt-1">Hand-picked for you</p>
            </div>
            <Link to="/search" className="flex items-center gap-1 text-red-500 hover:text-red-600 font-semibold text-sm group">
              See all <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => <RestaurantSkeleton key={n} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.slice(0, 6).map((restaurant, i) => (
                <div key={restaurant.id} className="animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                  <RestaurantCard restaurant={restaurant} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Collections ── */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>Collections</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {collections.map((c, i) => (
              <div key={c.title} className="relative h-52 rounded-2xl overflow-hidden group cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-300 card-hover animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="glass text-white text-xs font-bold px-2.5 py-1 rounded-full">{c.tag}</span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-bold text-base leading-tight">{c.title}</h3>
                  <p className="text-sm text-gray-300 mt-0.5">{c.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── App Download ── */}
      <section className="py-16 gradient-animated">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-white text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Get the Zomato App
              </h2>
              <p className="text-red-100 mb-8 text-lg">
                Order food, track delivery, and discover restaurants — all in one app.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-900 transition-colors flex items-center gap-3 justify-center">
                  <span className="text-2xl"></span>
                  <div className="text-left">
                    <p className="text-xs text-gray-300">Download on the</p>
                    <p className="font-bold text-base">App Store</p>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-900 transition-colors flex items-center gap-3 justify-center">
                  <span className="text-2xl">▶</span>
                  <div className="text-left">
                    <p className="text-xs text-gray-300">Get it on</p>
                    <p className="font-bold text-base">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="glass rounded-3xl p-6 shadow-2xl animate-float">
                <div className="w-52 h-52 bg-gradient-to-br from-gray-800 to-gray-950 rounded-2xl flex flex-col items-center justify-center">
                  <span className="text-6xl mb-3">📱</span>
                  <span className="text-white font-bold text-sm">Scan to Download</span>
                  <div className="grid grid-cols-5 gap-0.5 mt-3 opacity-60">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div key={i} className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
