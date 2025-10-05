import { Product } from '../lib/supabase';
import { Clock, TrendingUp } from 'lucide-react';

interface DealsSectionProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function DealsSection({ products, onProductClick, onAddToCart }: DealsSectionProps) {
  const dealsProducts = products
    .filter(p => p.compare_at_price && p.compare_at_price > p.price)
    .slice(0, 4);

  if (dealsProducts.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-br from-orange-900/20 to-black border-y border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="w-8 h-8 text-orange-500" />
            <h2 className="text-4xl font-bold text-white">Limited Time Deals</h2>
          </div>
          <p className="text-gray-400 text-lg">Incredible savings on professional gear</p>
          <div className="flex items-center justify-center space-x-2 mt-4 text-orange-400">
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Ends Soon - Don't Miss Out!</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dealsProducts.map((product) => {
            const discount = product.compare_at_price
              ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
              : 0;

            return (
              <div
                key={product.id}
                className="group bg-gray-900 rounded-xl overflow-hidden border-2 border-orange-500/30 hover:border-orange-500 transition-all transform hover:-translate-y-1"
              >
                <div className="relative aspect-square overflow-hidden bg-black">
                  <button onClick={() => onProductClick(product)} className="w-full h-full">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </button>
                  <div className="absolute top-3 left-3 bg-orange-500 text-white text-lg font-bold px-3 py-2 rounded-lg shadow-lg">
                    {discount}% OFF
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-sm text-orange-400 mb-1">{product.brand}</div>
                  <button
                    onClick={() => onProductClick(product)}
                    className="text-lg font-semibold text-white mb-3 hover:text-blue-400 transition-colors text-left line-clamp-2"
                  >
                    {product.name}
                  </button>

                  <div className="flex items-baseline space-x-2 mb-4">
                    <span className="text-2xl font-bold text-white">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ${product.compare_at_price?.toLocaleString()}
                    </span>
                  </div>

                  <div className="text-sm text-orange-400 font-semibold mb-3">
                    Save ${((product.compare_at_price || 0) - product.price).toLocaleString()}
                  </div>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
