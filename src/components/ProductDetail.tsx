import { useState } from 'react';
import { X, ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import { Product } from '../lib/supabase';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

export default function ProductDetail({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  isInWishlist
}: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/95 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onClose}
            className="mb-4 text-gray-400 hover:text-white transition-colors flex items-center space-x-2"
          >
            <X className="w-6 h-6" />
            <span>Close</span>
          </button>

          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div>
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-800 mb-4">
                  <img
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />

                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}
                </div>

                {product.images.length > 1 && (
                  <div className="flex space-x-2 overflow-x-auto">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                          currentImageIndex === index
                            ? 'border-blue-500'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="text-sm text-blue-400 mb-2">{product.brand}</div>
                <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400">
                    {product.rating} ({product.review_count} reviews)
                  </span>
                </div>

                <div className="flex items-baseline space-x-3 mb-6">
                  <span className="text-4xl font-bold text-white">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.compare_at_price && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ${product.compare_at_price.toLocaleString()}
                      </span>
                      <span className="text-orange-500 font-semibold">
                        Save ${(product.compare_at_price - product.price).toLocaleString()}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-gray-300 mb-8 leading-relaxed">{product.description}</p>

                <div className="bg-gray-800 rounded-lg p-4 mb-6">
                  <h3 className="text-white font-semibold mb-3">Specifications</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xs text-gray-400 uppercase">{key}</div>
                        <div className="text-white font-medium">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center border border-gray-700 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-white hover:bg-gray-800 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-white font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-2 text-white hover:bg-gray-800 transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-sm text-gray-400">
                    {product.stock > 0 ? (
                      <span className="text-green-400">{product.stock} in stock</span>
                    ) : (
                      <span className="text-red-400">Out of stock</span>
                    )}
                  </div>
                </div>

                <div className="flex space-x-4 mb-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                    className={`flex-1 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                      product.stock === 0
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                  </button>

                  <button
                    onClick={() => onAddToWishlist(product)}
                    className={`px-6 py-4 rounded-lg font-semibold transition-all ${
                      isInWishlist
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-gray-800 hover:bg-gray-700 text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-white font-semibold mb-1">Need Help?</div>
                      <p className="text-sm text-gray-300 mb-2">
                        Contact our experts for product advice and support
                      </p>
                      <a
                        href="mailto:flexlensmedia@gmail.com"
                        className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        flexlensmedia@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
