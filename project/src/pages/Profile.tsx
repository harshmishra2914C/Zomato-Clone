import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, CreditCard, Heart, Package, Bell, LogOut, ChevronRight, Camera, Star, Edit2 } from 'lucide-react';

const getInitials = (name?: string) => {
  if (!name) return 'ZU';
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');
};

export default function Profile({ user, onLogout }: { user: any | null; onLogout: () => void }) {
  const storedUser = user || JSON.parse(localStorage.getItem('user') || 'null');
  const profile = {
    name: storedUser?.name || 'Zomato User',
    email: storedUser?.email || 'No email added',
    phone: storedUser?.mobile || 'No mobile added',
    image: storedUser?.image ? `http://localhost:8001${storedUser.image}` : '',
    addresses: [
      { id: 1, type: 'Home', icon: '🏠', address: '123 Main Street, Banjara Hills, Hyderabad' },
      { id: 2, type: 'Work', icon: '💼', address: '456 Tech Park, Hitech City, Hyderabad' },
    ],
  };

  const initials = getInitials(profile.name);

  const menuItems = [
    { icon: Package, label: 'Order History', href: '/orders', count: 2, color: 'bg-blue-100 text-blue-600' },
    { icon: Heart, label: 'Favorites', href: '/favorites', count: 4, color: 'bg-red-100 text-red-600' },
    { icon: MapPin, label: 'Saved Addresses', href: '#', count: 2, color: 'bg-green-100 text-green-600' },
    { icon: CreditCard, label: 'Payment Methods', href: '#', color: 'bg-purple-100 text-purple-600' },
    { icon: Bell, label: 'Notifications', href: '#', color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-8">
      <div className="max-w-2xl mx-auto px-4">

        {/* Profile Hero Card */}
        <div className="bg-white rounded-3xl p-6 shadow-card border border-gray-100 mb-5 overflow-hidden relative">
          {/* Background gradient */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-red-500 to-orange-500 opacity-10 rounded-t-3xl" />

          <div className="relative flex items-start gap-4">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 bg-gradient-to-br from-red-400 via-red-500 to-orange-500 rounded-2xl flex items-center justify-center overflow-hidden shadow-brand">
                {profile.image ? (
                  <img src={profile.image} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-extrabold text-white">{initials}</span>
                )}
              </div>
              <button className="absolute -bottom-1 -right-1 bg-white rounded-full p-1.5 shadow-md hover:bg-red-50 transition-colors border border-gray-100">
                <Camera className="w-3.5 h-3.5 text-red-500" />
              </button>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-xl font-extrabold text-gray-900 leading-tight">{profile.name}</h1>
                  <div className="flex items-center gap-1 mt-0.5">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-xs text-gray-400 ml-1">Gold Member</span>
                  </div>
                </div>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-red-500 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-colors">
                  <Edit2 className="w-3 h-3" />
                  Edit
                </button>
              </div>
              <div className="flex flex-col gap-1 mt-3">
                <div className="flex items-center text-gray-500 text-sm">
                  <Mail className="w-3.5 h-3.5 mr-1.5 text-gray-400 flex-shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-gray-400 flex-shrink-0" />
                  <span>{profile.phone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-gray-100">
            {[
              { label: 'Orders', value: '12' },
              { label: 'Reviews', value: '4' },
              { label: 'Rewards', value: '₹200' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-lg font-extrabold text-gray-900">{value}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden mb-5">
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              to={item.href}
              className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="font-semibold text-gray-900">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count && (
                  <span className="bg-red-100 text-red-600 px-2.5 py-0.5 rounded-full text-xs font-bold">
                    {item.count}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>

        {/* Referral Card */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-5 text-white mb-5 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg mb-1">🎁 Invite & Earn</h3>
              <p className="text-amber-100 text-sm">Get ₹200 for every friend who orders using your code</p>
            </div>
            <div className="text-right">
              <div className="bg-white text-amber-600 px-4 py-2 rounded-xl font-extrabold text-sm shadow-sm">
                ZOMATO200
              </div>
              <p className="text-amber-200 text-xs mt-1">Tap to copy</p>
            </div>
          </div>
        </div>

        {/* Addresses */}
        <div className="bg-white rounded-2xl p-5 shadow-card border border-gray-100 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Saved Addresses</h3>
            <button className="text-red-500 font-semibold text-sm hover:text-red-600">+ Add New</button>
          </div>
          <div className="space-y-3">
            {profile.addresses.map((addr) => (
              <div key={addr.id} className="flex items-start gap-3 p-3 border-2 border-gray-100 rounded-xl hover:border-red-300 hover:bg-red-50/30 transition-all cursor-pointer group">
                <span className="text-xl">{addr.icon}</span>
                <div>
                  <span className="font-bold text-gray-900 text-sm">{addr.type}</span>
                  <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{addr.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 bg-white text-red-500 py-4 rounded-2xl shadow-card border border-red-100 hover:bg-red-50 hover:border-red-200 transition-all font-bold"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>

        <p className="text-center text-gray-400 text-xs mt-6">
          Zomato Clone © {new Date().getFullYear()} · All rights reserved
        </p>
      </div>
    </div>
  );
}
