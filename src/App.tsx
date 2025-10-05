import { useState, useEffect } from 'react';
import { supabase, Product, Category } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductGrid from './components/ProductGrid';
import DealsSection from './components/DealsSection';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Footer from './components/Footer';

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [currentView, setCurrentView] = useState<'home' | string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<Map<string, number>>(new Map());
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));

  useEffect(() => {
    loadCategories();
    loadProducts();
    loadCart();
    loadWishlist();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [currentView, products]);

  const loadCategories = async () => {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    if (data) setCategories(data);
  };

  const loadProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  const loadCart = async () => {
    const { data } = await supabase
      .from('cart_items')
      .select('product_id, quantity')
      .eq('user_id', sessionId);

    if (data) {
      const newCart = new Map<string, number>();
      data.forEach(item => newCart.set(item.product_id, item.quantity));
      setCartItems(newCart);
    }
  };

  const loadWishlist = async () => {
    const { data } = await supabase
      .from('wishlist_items')
      .select('product_id')
      .eq('user_id', sessionId);

    if (data) {
      setWishlistIds(new Set(data.map(item => item.product_id)));
    }
  };

  const filterProducts = () => {
    if (currentView === 'home') {
      setFilteredProducts(products.filter(p => p.featured));
    } else {
      const category = categories.find(c => c.slug === currentView);
      if (category) {
        setFilteredProducts(products.filter(p => p.category_id === category.id));
      }
    }
  };

  const handleAddToCart = async (product: Product) => {
    const currentQty = cartItems.get(product.id) || 0;
    const newQty = currentQty + 1;

    if (currentQty === 0) {
      await supabase.from('cart_items').insert({
        user_id: sessionId,
        product_id: product.id,
        quantity: 1
      });
    } else {
      await supabase
        .from('cart_items')
        .update({ quantity: newQty, updated_at: new Date().toISOString() })
        .eq('user_id', sessionId)
        .eq('product_id', product.id);
    }

    const newCart = new Map(cartItems);
    newCart.set(product.id, newQty);
    setCartItems(newCart);
  };

  const handleUpdateCartQuantity = async (productId: string, delta: number) => {
    const currentQty = cartItems.get(productId) || 0;
    const newQty = currentQty + delta;

    if (newQty <= 0) {
      await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', sessionId)
        .eq('product_id', productId);

      const newCart = new Map(cartItems);
      newCart.delete(productId);
      setCartItems(newCart);
    } else {
      await supabase
        .from('cart_items')
        .update({ quantity: newQty, updated_at: new Date().toISOString() })
        .eq('user_id', sessionId)
        .eq('product_id', productId);

      const newCart = new Map(cartItems);
      newCart.set(productId, newQty);
      setCartItems(newCart);
    }
  };

  const handleRemoveFromCart = async (productId: string) => {
    await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', sessionId)
      .eq('product_id', productId);

    const newCart = new Map(cartItems);
    newCart.delete(productId);
    setCartItems(newCart);
  };

  const handleToggleWishlist = async (product: Product) => {
    if (wishlistIds.has(product.id)) {
      await supabase
        .from('wishlist_items')
        .delete()
        .eq('user_id', sessionId)
        .eq('product_id', product.id);

      const newWishlist = new Set(wishlistIds);
      newWishlist.delete(product.id);
      setWishlistIds(newWishlist);
    } else {
      await supabase.from('wishlist_items').insert({
        user_id: sessionId,
        product_id: product.id
      });

      const newWishlist = new Set(wishlistIds);
      newWishlist.add(product.id);
      setWishlistIds(newWishlist);
    }
  };

  const handleCheckout = () => {
    alert('Thank you for your interest! Checkout is coming soon. Contact flexlensmedia@gmail.com for orders.');
    setIsCartOpen(false);
  };

  const cartItemsArray = Array.from(cartItems.entries()).map(([productId, quantity]) => {
    const product = products.find(p => p.id === productId);
    return product ? { product, quantity } : null;
  }).filter(Boolean) as Array<{ product: Product; quantity: number }>;

  const wishlistProducts = products.filter(p => wishlistIds.has(p.id));

  const totalCartItems = Array.from(cartItems.values()).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-black">
      <Header
        cartCount={totalCartItems}
        wishlistCount={wishlistIds.size}
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onCategoryClick={setCurrentView}
        currentView={currentView}
      />

      {currentView === 'home' ? (
        <>
          <Hero onShopClick={() => setCurrentView('dslr-cameras')} />
          <CategoryGrid
            categories={categories}
            onCategoryClick={setCurrentView}
          />
          <DealsSection
            products={products}
            onProductClick={setSelectedProduct}
            onAddToCart={handleAddToCart}
          />
          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleToggleWishlist}
            onProductClick={setSelectedProduct}
            wishlistProductIds={wishlistIds}
            title="Featured Products"
            subtitle="Handpicked gear for creators who demand excellence"
          />
        </>
      ) : (
        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleToggleWishlist}
          onProductClick={setSelectedProduct}
          wishlistProductIds={wishlistIds}
          title={currentView.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          subtitle={`Browse our professional ${currentView.split('-').join(' ')} collection`}
        />
      )}

      <Footer />

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleToggleWishlist}
          isInWishlist={wishlistIds.has(selectedProduct.id)}
        />
      )}

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItemsArray}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <Wishlist
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistProducts}
        onRemoveItem={(productId) => {
          const product = products.find(p => p.id === productId);
          if (product) handleToggleWishlist(product);
        }}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default App;
