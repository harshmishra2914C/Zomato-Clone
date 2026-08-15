import { Link } from 'react-router-dom';
import { Flame, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const footerLinks = {
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Team', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  'For Restaurants': [
    { label: 'Partner With Us', href: '#' },
    { label: 'Advertise', href: '#' },
    { label: 'For Enterprises', href: '#' },
  ],
  'Learn More': [
    { label: 'Privacy', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Sitemap', href: '#' },
  ],
  'Social Links': [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Twitter', href: '#' },
    { label: 'YouTube', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-2xl font-bold mb-1">Get exclusive deals in your inbox!</h3>
              <p className="text-red-100 text-sm">Subscribe for the latest offers and restaurant news.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-3 rounded-xl text-gray-900 font-medium outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-gray-900 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-800 transition-colors flex-shrink-0">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-brand">
                <Flame className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-white text-xl font-extrabold tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Zomato
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Discover the best food & drinks in your neighborhood. Fast delivery, amazing taste.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-red-400 text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
              <a href="mailto:support@zomato.com" className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
                <Mail className="w-4 h-4" />
                support@zomato.com
              </a>
              <a href="tel:1800123456" className="flex items-center gap-1.5 hover:text-gray-300 transition-colors">
                <Phone className="w-4 h-4" />
                1800-123-456
              </a>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Hyderabad, India
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Zomato Clone. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
