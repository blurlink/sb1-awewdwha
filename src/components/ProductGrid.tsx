import { Product } from '../lib/supabase';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onProductClick: (product: Product) => void;
  wishlistProductIds: Set<string>;
  title?: string;
  subtitle?: string;
}

export default function ProductGrid({
  products,
  onAddToCart,
  onAddToWishlist,
  onProductClick,
  wishlistProductIds,
  title = 'Featured Products',
  subtitle = 'Handpicked gear for creators'
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-lg">No products found in this category</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">{title}</h2>
          <p className="text-gray-400 text-lg">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
              onProductClick={onProductClick}
              isInWishlist={wishlistProductIds.has(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
