import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, LogIn, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const location = useLocation();
  const { getCartItemCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cartCount = getCartItemCount();
  const isHome = location.pathname === '/';
  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/search', label: 'Explore', icon: Search },
    { to: '/favorites', label: 'Favorites', icon: Heart },
    { to: '/orders', label: 'Orders' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const headerClass = isHome && !scrolled
    ? 'bg-transparent absolute'
    : 'glass-white shadow-md fixed';

  return (
    <header className={`${headerClass} top-0 left-0 right-0 z-50 transition-all duration-400 w-full`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-brand group-hover:scale-110 transition-transform duration-300">
              <Flame className="w-5 h-5 text-white fill-white" />
            </div>
            <span className={`text-xl font-extrabold tracking-tight ${isHome && !scrolled ? 'text-white' : 'gradient-text'} font-['Poppins',sans-serif] transition-colors duration-300`}>
              Zomato
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-4 py-2 rounded-xl font-medium text-sm flex items-center gap-1.5 transition-all duration-200
                  ${isHome && !scrolled
                    ? isActive(to)
                      ? 'text-white bg-white/20'
                      : 'text-white/90 hover:text-white hover:bg-white/15'
                    : isActive(to)
                      ? 'text-red-600 bg-red-50'
                      : 'text-gray-700 hover:text-red-500 hover:bg-red-50/60'
                  }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {label}
                {isActive(to) && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            {/* Cart */}
            <Link
              to="/cart"
              className={`relative p-2.5 rounded-xl transition-all duration-200
                ${isHome && !scrolled ? 'text-white hover:bg-white/15' : 'text-gray-700 hover:bg-red-50 hover:text-red-500'}`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in shadow-brand">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile / Login */}
            {isLoggedIn ? (
              <Link
                to="/profile"
                className={`p-2.5 rounded-xl transition-all duration-200
                  ${isHome && !scrolled ? 'text-white hover:bg-white/15' : 'text-gray-700 hover:bg-red-50 hover:text-red-500'}`}
              >
                <User className="w-5 h-5" />
              </Link>
            ) : (
              <Link
                to="/login"
                className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200
                  ${isHome && !scrolled
                    ? 'border border-white/40 text-white hover:bg-white/15'
                    : 'bg-red-500 text-white hover:bg-red-600 shadow-brand'}`}
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl transition-colors
                ${isHome && !scrolled ? 'text-white hover:bg-white/15' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-white border-t border-gray-100 shadow-lg animate-slide-up">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 py-3 px-4 rounded-xl font-medium transition-colors
                  ${isActive(to) ? 'text-red-600 bg-red-50' : 'text-gray-700 hover:bg-gray-50'}`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {label}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100">
              {isLoggedIn ? (
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 py-3 px-4 rounded-xl font-medium text-gray-700 hover:bg-gray-50"
                >
                  <User className="w-4 h-4" />
                  Profile
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 py-3 px-4 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Login / Sign Up
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
