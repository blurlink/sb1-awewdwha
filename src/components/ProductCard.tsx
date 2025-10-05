import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onProductClick: (product: Product) => void;
  isInWishlist: boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  onProductClick,
  isInWishlist
}: ProductCardProps) {
  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;

  return (
    <div className="group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all transform hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        <button onClick={() => onProductClick(product)} className="w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </button>

        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </div>
        )}

        {product.featured && (
          <div className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
            FEATURED
          </div>
        )}

        <button
          onClick={() => onAddToWishlist(product)}
          className={`absolute bottom-3 right-3 p-2 rounded-full transition-all ${
            isInWishlist
              ? 'bg-orange-500 text-white'
              : 'bg-white/90 text-gray-800 hover:bg-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="p-5">
        <div className="text-sm text-gray-400 mb-1">{product.brand}</div>
        <button
          onClick={() => onProductClick(product)}
          className="text-lg font-semibold text-white mb-2 hover:text-blue-400 transition-colors text-left line-clamp-2"
        >
          {product.name}
        </button>

        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-500 fill-current'
                    : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-400">
            {product.rating} ({product.review_count})
          </span>
        </div>

        <div className="flex items-baseline space-x-2 mb-4">
          <span className="text-2xl font-bold text-white">
            ${product.price.toLocaleString()}
          </span>
          {product.compare_at_price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.compare_at_price.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
            product.stock === 0
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
        </button>

        {product.stock > 0 && product.stock <= 10 && (
          <div className="mt-2 text-xs text-orange-400 text-center">
            Only {product.stock} left in stock!
          </div>
        )}
      </div>
    </div>
  );
}
