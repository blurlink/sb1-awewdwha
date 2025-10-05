import { ShoppingCart, Heart, Search, Menu, X, Camera, Mail } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
  onWishlistClick: () => void;
  onCategoryClick: (category: string) => void;
  currentView: string;
}

export default function Header({
  cartCount,
  wishlistCount,
  onCartClick,
  onWishlistClick,
  onCategoryClick,
  currentView
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: 'DSLR', slug: 'dslr-cameras' },
    { name: 'Mirrorless', slug: 'mirrorless-cameras' },
    { name: 'Lenses', slug: 'ef-lenses' },
    { name: 'Drones', slug: 'drones' },
    { name: 'Lighting', slug: 'lighting-flashes' },
    { name: 'Cinema', slug: 'cinema-video' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => {
              onCategoryClick('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center space-x-2 group"
          >
            <Camera className="w-8 h-8 text-blue-500 group-hover:text-blue-400 transition-colors" />
            <div className="flex flex-col items-start">
              <span className="text-xl font-bold text-white tracking-tight">Flex Lens</span>
              <span className="text-[10px] text-gray-400 -mt-1">Capture. Create. Inspire.</span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-6">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => onCategoryClick(cat.slug)}
                className={`text-sm font-medium transition-colors ${
                  currentView === cat.slug
                    ? 'text-blue-500'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
            <a
              href="mailto:flexlensmedia@gmail.com"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors flex items-center space-x-1"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="text-gray-300 hover:text-white transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={onWishlistClick}
              className="relative text-gray-300 hover:text-white transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onCartClick}
              className="relative text-gray-300 hover:text-white transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white transition-colors lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-3">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => {
                    onCategoryClick(cat.slug);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-sm font-medium transition-colors py-2 ${
                    currentView === cat.slug
                      ? 'text-blue-500'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
              <a
                href="mailto:flexlensmedia@gmail.com"
                className="text-left text-sm font-medium text-gray-300 hover:text-white transition-colors py-2 flex items-center space-x-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Us</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
