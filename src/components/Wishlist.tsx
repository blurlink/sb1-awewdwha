import { X, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../lib/supabase';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveItem: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function Wishlist({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onAddToCart
}: WishlistProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-gray-900 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-white">Wishlist</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <Heart className="w-20 h-20 text-gray-700 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Your wishlist is empty</h3>
            <p className="text-gray-400 mb-6">Save items you love for later</p>
            <button
              onClick={onClose}
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.map((product) => (
              <div
                key={product.id}
                className="bg-gray-800 rounded-lg p-4 border border-gray-700"
              >
                <div className="flex space-x-4 mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-400 mb-2">{product.brand}</p>
                    <div className="text-lg font-bold text-white">
                      ${product.price.toLocaleString()}
                    </div>
                    {product.compare_at_price && (
                      <div className="text-sm text-gray-500 line-through">
                        ${product.compare_at_price.toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onRemoveItem(product.id);
                    }}
                    disabled={product.stock === 0}
                    className={`flex-1 py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                      product.stock === 0
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                  </button>

                  <button
                    onClick={() => onRemoveItem(product.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
