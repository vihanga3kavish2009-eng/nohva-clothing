import { Search, User, ShoppingBag, ArrowRight, Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";

const Header = ({ cartCount }: { cartCount: number }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-3xl font-bold tracking-tighter">NOHVA</Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`text-xs font-semibold uppercase tracking-widest pb-1 transition-all ${
                location.pathname === "/" ? "border-b-2 border-black" : "text-gray-400 hover:text-black"
              }`}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              className={`text-xs font-semibold uppercase tracking-widest pb-1 transition-all ${
                location.pathname === "/shop" ? "border-b-2 border-black" : "text-gray-400 hover:text-black"
              }`}
            >
              Shop
            </Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-gray-50 rounded-full transition-colors"
          >
            <Search size={20} />
          </button>
          <Link to="/admin" className="hidden sm:block p-2 hover:bg-gray-50 rounded-full transition-colors">
            <User size={20} />
          </Link>
          <Link to="/cart" className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute top-0 right-0 bg-brand-yellow text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">{cartCount}</span>
          </Link>
          <button 
            className="md:hidden p-2 hover:bg-gray-50 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="max-w-7xl mx-auto w-full px-6 h-20 flex items-center justify-between">
              <span className="text-2xl font-bold tracking-tighter">SEARCH</span>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-2 hover:bg-gray-50 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center px-6">
              <form onSubmit={handleSearch} className="w-full max-w-2xl">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="WHAT ARE YOU LOOKING FOR?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-black py-4 text-2xl md:text-4xl font-bold uppercase tracking-tighter focus:ring-0 placeholder:text-gray-200"
                />
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Press enter to search</p>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-6"
          >
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className={`text-xs font-bold uppercase tracking-widest ${location.pathname === "/" ? "text-black" : "text-gray-400"}`}
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setIsMenuOpen(false)}
              className={`text-xs font-bold uppercase tracking-widest ${location.pathname === "/shop" ? "text-black" : "text-gray-400"}`}
            >
              Shop
            </Link>
            <Link 
              to="/cart" 
              onClick={() => setIsMenuOpen(false)}
              className={`text-xs font-bold uppercase tracking-widest ${location.pathname === "/cart" ? "text-black" : "text-gray-400"}`}
            >
              Cart
            </Link>
            <Link 
              to="/admin" 
              onClick={() => setIsMenuOpen(false)}
              className={`text-xs font-bold uppercase tracking-widest ${location.pathname === "/admin" ? "text-black" : "text-gray-400"}`}
            >
              Admin
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => (
  <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop" 
        alt="Hero Background" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20"></div>
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <span className="text-brand-yellow text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
          Season 002 / Autumn 24
        </span>
        <h2 className="heading-display text-white text-7xl md:text-9xl mb-12">
          Architectural<br />Monolith
        </h2>
        
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <Link to="/shop" className="bg-brand-yellow text-black px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300">
            Explore Collection
          </Link>
          
          <div className="flex gap-4 max-w-sm">
            <div className="w-px h-16 bg-brand-yellow/50 shrink-0"></div>
            <p className="text-white/80 text-sm leading-relaxed">
              A design exploration of structural resilience and adaptability. 
              Redefining the silhouette through heavy-weight fabrics and 
              monochromatic geometry.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const GridItem = ({ title, image }: { title: string, image: string }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="relative group cursor-pointer overflow-hidden"
  >
    <div className="aspect-[16/9] md:aspect-auto md:h-[400px]">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
    </div>
    <div className="absolute inset-0 p-8 flex flex-col justify-center">
      <h3 className="heading-display text-white text-4xl md:text-5xl mb-4 group-hover:text-brand-yellow transition-colors">
        {title}
      </h3>
      <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
        View All <ArrowRight size={12} />
      </div>
    </div>
  </motion.div>
);

const CollectionGrid = () => (
  <section className="py-20 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <GridItem 
        title="Sculptural Blazers" 
        image="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop" 
      />
      <GridItem 
        title="Kids Archive" 
        image="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=1000&auto=format&fit=crop" 
      />
      <GridItem 
        title="Core Essentials" 
        image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop" 
      />
      <GridItem 
        title="Kiyana Worker Shop" 
        image="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" 
      />
    </div>
  </section>
);

const Newsletter = () => {
  const [email, setEmail] = useState("");
  
  return (
    <section className="bg-brand-yellow py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <h2 className="heading-display text-6xl md:text-7xl mb-6">Join the Archive</h2>
          <p className="text-brand-black/70 font-medium leading-relaxed">
            Early access to limited releases, editorial content, and private archive sales.
          </p>
        </div>
        
        <div className="w-full md:w-auto flex flex-col md:flex-row gap-4">
          <div className="relative group">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-b-2 border-black/20 focus:border-black outline-none px-4 py-4 w-full md:w-80 text-xs font-bold tracking-widest transition-colors"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-focus-within:opacity-100 transition-opacity">
              <ArrowRight size={16} />
            </div>
          </div>
          <button className="bg-brand-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            Submit Archive Request
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-brand-black text-white py-24 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
      <div className="md:col-span-1">
        <h2 className="text-3xl font-bold tracking-tighter mb-8">NOHVA</h2>
        <p className="text-white/40 text-xs leading-relaxed uppercase tracking-widest">
          An architectural monolith for the modern wardrobe. Born in the concrete, defined by structure.
        </p>
      </div>
      
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Shop</h4>
        <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
          <li><Link to="/shop" className="hover:text-brand-yellow transition-colors">New Arrivals</Link></li>
          <li><Link to="/shop" className="hover:text-brand-yellow transition-colors">Collections</Link></li>
          <li><Link to="/shop" className="hover:text-brand-yellow transition-colors">The Archive</Link></li>
        </ul>
      </div>
      
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Support</h4>
        <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
          <li><a href="#" className="hover:text-brand-yellow transition-colors">Sustainability</a></li>
          <li><a href="#" className="hover:text-brand-yellow transition-colors">Shipping & Returns</a></li>
          <li><a href="#" className="hover:text-brand-yellow transition-colors">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-brand-yellow transition-colors">Terms of Service</a></li>
        </ul>
      </div>
      
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-8">Social</h4>
        <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest">
          <li><a href="#" className="hover:text-brand-yellow transition-colors">Instagram</a></li>
          <li><a href="#" className="hover:text-brand-yellow transition-colors">LinkedIn</a></li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/20">
      <p>© 2024 NOHVA Archive</p>
      <div className="flex gap-8">
        <Link to="/admin" className="hover:text-white transition-colors">Admin Portal</Link>
        <p>Designed by Structure</p>
      </div>
    </div>
  </footer>
);

const useProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const contentType = response.headers.get("content-type");
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMsg = errorData.error || errorData.message || "Unknown error";
        console.warn(`API Not Ready (${response.status}):`, errorMsg);
        
        // If it's a 502, 503 or 404 (during startup), retry
        if (response.status >= 500 || response.status === 404) {
          setTimeout(fetchProducts, 2000);
        }
        return;
      }

      if (contentType && contentType.includes("application/json")) {
        const data = await response.json();
        setProducts(data);
        setDbError(null);
      } else {
        // If we got HTML, the server might still be initializing Vite or routing
        const text = await response.text();
        if (text.includes("<!DOCTYPE html>") || text.includes("<!doctype html>")) {
          console.log("Server initializing, retrying...");
          setTimeout(fetchProducts, 2000);
        } else {
          console.error("Expected JSON but got:", text.substring(0, 100));
        }
      }
    } catch (error: any) {
      console.error("Network error fetching products:", error);
      setDbError(error.message);
      setTimeout(fetchProducts, 5000);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProducts();
  }, []);

  return [products, setProducts, loading, dbError] as const;
};

const useCart = () => {
  const [cart, setCart] = useState<any[]>(() => {
    const saved = localStorage.getItem("nohva_cart");
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem("nohva_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: any) => {
    setCart(prev => [...prev, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId: number) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  return { cart, addToCart, removeFromCart, clearCart };
};

const HomePage = ({ products, onAddToCart }: { products: any[], onAddToCart: (p: any) => void }) => {
  const featuredProducts = products.slice(0, 3);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400 mb-4">Curated Selection</p>
            <h2 className="heading-display text-6xl md:text-7xl">Featured</h2>
          </div>
          <Link to="/shop" className="text-[10px] font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-all">
            View All
          </Link>
        </div>
        
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="min-h-[200px] flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-2xl">
            <p className="text-gray-300 text-[10px] font-bold uppercase tracking-[0.3em]">
              New collection arriving soon
            </p>
          </div>
        )}
      </section>

      <CollectionGrid />
      <Newsletter />
    </motion.div>
  );
};

const ProductCard = ({ product, onAddToCart }: { product: any, onAddToCart: (p: any) => void, key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group"
  >
    <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
        <button 
          onClick={() => onAddToCart(product)}
          className="bg-white text-black text-[10px] font-bold uppercase tracking-[0.3em] px-8 py-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-brand-yellow"
        >
          Add to Bag
        </button>
      </div>
      {product.isNew && (
        <span className="absolute top-4 left-4 bg-black text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1">New</span>
      )}
    </div>
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{product.category}</p>
        <h3 className="text-xs font-bold uppercase tracking-widest">{product.name}</h3>
      </div>
      <p className="text-xs font-bold tracking-widest">LKR {product.price.toLocaleString()}</p>
    </div>
  </motion.div>
);

const ShopPage = ({ products, onAddToCart }: { products: any[], onAddToCart: (p: any) => void }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  
  const types = ["All", ...Array.from(new Set(
    products
      .filter(p => activeCategory === "All" || p.category === activeCategory)
      .map(p => p.type)
  ))];

  const filteredProducts = products.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const typeMatch = activeType === "All" || p.type === activeType;
    const searchMatch = !searchQuery || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && typeMatch && searchMatch;
  });

  // Reset type when category changes
  React.useEffect(() => {
    setActiveType("All");
  }, [activeCategory]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <h2 className="heading-display text-6xl md:text-8xl">Shop</h2>
              {searchQuery && (
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mt-4">
                  Showing results for: <span className="text-black">"{searchQuery}"</span>
                </p>
              )}
            </div>
          </div>
          
          <div className="space-y-8">
            {/* Main Categories */}
            <div className="flex items-center gap-8 border-b border-gray-100 pb-4 overflow-x-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-bold uppercase tracking-[0.2em] transition-all relative pb-2 whitespace-nowrap ${
                    activeCategory === cat ? "text-black" : "text-gray-400 hover:text-black"
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div 
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-black"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Sub Categories (Types) */}
            {types.length > 1 && (
              <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveType(type)}
                    className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2 border transition-all whitespace-nowrap ${
                      activeType === type 
                        ? "bg-black text-white border-black" 
                        : "bg-transparent text-gray-400 border-gray-100 hover:border-black hover:text-black"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-2xl">
            <div className="text-center">
              <p className="text-gray-300 text-xs font-bold uppercase tracking-[0.3em] mb-4">
                No products found in {activeCategory}
              </p>
              <p className="text-gray-200 text-[10px] uppercase tracking-widest">
                The archive is currently being updated.
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const CartPage = ({ cart, onRemove }: { cart: any[], onRemove: (id: number) => void }) => {
  const total = cart.reduce((acc, curr) => acc + curr.price, 0);

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
      >
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-8">
            <ShoppingBag size={32} className="text-gray-300" />
          </div>
          <h1 className="text-3xl font-bold tracking-tighter mb-4 uppercase">Your Bag is Empty</h1>
          <p className="text-gray-500 text-sm max-w-md mb-10">
            Looks like you haven't added anything to your collection yet. Explore our latest arrivals and find something that speaks to your style.
          </p>
          <Link 
            to="/shop" 
            className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] px-10 py-5 hover:bg-brand-yellow hover:text-black transition-all"
          >
            Explore Shop
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      <h1 className="text-4xl font-bold tracking-tighter mb-12 uppercase">Your Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          {cart.map((item) => (
            <div key={item.cartId} className="flex gap-6 border-b border-gray-100 pb-8">
              <div className="w-24 h-32 bg-gray-100 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xs font-bold uppercase tracking-widest">{item.name}</h3>
                    <button onClick={() => onRemove(item.cartId)} className="text-gray-300 hover:text-black transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">{item.category} / {item.type}</p>
                </div>
                <p className="text-xs font-bold tracking-widest">LKR {item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="lg:col-span-4">
          <div className="bg-gray-50 p-8">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-gray-400">Subtotal</span>
                <span>LKR {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                <span className="text-gray-400">Shipping</span>
                <span>Calculated at next step</span>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4 mb-8 flex justify-between text-sm font-bold uppercase tracking-widest">
              <span>Total</span>
              <span>LKR {total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-black text-white py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-brand-yellow hover:text-black transition-all">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem("nohva_admin_auth") === "true";
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate("/admin");
    }
  }, [isAuthenticated, navigate]);

  return isAuthenticated ? <>{children}</> : null;
};

const AdminLoginPage = () => {
  const [username, setUsername] = useState("");
  const [passkey, setPasskey] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "nohva" && passkey === "nohva2025") {
      localStorage.setItem("nohva_admin_auth", "true");
      navigate("/admin/dashboard");
    } else {
      setError("Invalid credentials. Access denied.");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F9F9F9] flex items-center justify-center px-6 py-20"
    >
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white w-full max-w-md relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-12 md:p-16"
      >
        {/* Yellow Accent Triangle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow translate-x-16 -translate-y-16 rotate-45"></div>
        
        <div className="relative z-10 text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">NOHVA</h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">Admin Portal</p>
        </div>

        <form className="relative z-10 space-y-12" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-widest p-4 text-center">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-black transition-colors text-sm font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block">Passkey</label>
            <input 
              type="password" 
              required
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-3 outline-none focus:border-black transition-colors text-sm font-medium"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-black text-white py-5 text-xs font-bold uppercase tracking-[0.3em] hover:bg-brand-yellow hover:text-black transition-all duration-500 mt-8"
          >
            Authenticate
          </button>
        </form>

        <div className="mt-12 text-center">
          <Link to="/" className="text-[10px] font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-colors">
            Return to Storefront
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
};

const DashboardPage = ({ products, setProducts }: { products: any[], setProducts: any }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Women",
    type: "",
    size: "",
    image: ""
  });

  const totalRevenue = products.reduce((acc, curr) => acc + curr.price, 0);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    let file: File | null = null;
    if ('target' in e && 'files' in e.target && e.target.files) {
      file = e.target.files[0];
    } else if ('dataTransfer' in e && e.dataTransfer.files) {
      file = e.dataTransfer.files[0];
    }

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newProductData = {
      name: formData.name.toUpperCase(),
      category: formData.category.toUpperCase(),
      type: formData.type.toUpperCase(),
      size: formData.size.toUpperCase(),
      price: Number(formData.price),
      image: formData.image || "https://picsum.photos/seed/fashion/200/200"
    };

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductData)
      });
      const savedProduct = await response.json();
      setProducts([savedProduct, ...products]);
      setFormData({ name: "", price: "", category: "Women", type: "", size: "", image: "" });
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      setProducts(products.filter(p => (p._id || p.id) !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("nohva_admin_auth");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col fixed inset-y-0 z-50">
        <div className="px-8 py-10">
          <Link to="/" className="text-2xl font-black tracking-tighter text-black uppercase">NOHVA</Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button className="w-full flex items-center px-4 py-3 text-xs font-bold tracking-widest bg-brand-yellow text-black uppercase transition-all">
            <Menu className="mr-3" size={16} />
            Dashboard
          </button>
          <Link to="/" className="flex items-center px-4 py-3 text-xs font-bold tracking-widest text-gray-400 hover:text-black uppercase transition-all">
            <ShoppingBag className="mr-3" size={16} />
            Storefront
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 text-xs font-bold tracking-widest text-red-500 hover:bg-red-50 uppercase transition-all"
          >
            <LogOut className="mr-3" size={16} />
            Logout
          </button>
        </nav>
        <div className="p-8 bg-gray-50 mt-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-black flex items-center justify-center text-white">
              <span className="font-bold text-xs uppercase">NA</span>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-black">Admin Nohva</p>
              <p className="text-[8px] text-gray-400 uppercase tracking-widest">Architectural Tier</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8 lg:p-12">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-black uppercase mb-2">Architectural Overview</h1>
            <p className="text-gray-400 font-light tracking-[0.2em] text-[10px] uppercase">Women & Kids Management / Q4 Session</p>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 flex flex-col justify-between h-48 border border-gray-100">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Total Products</span>
              <div className="p-2 bg-gray-50 rounded-full"><Search size={16} className="text-black" /></div>
            </div>
            <div>
              <h2 className="text-5xl font-black tracking-tighter text-black">{products.length}</h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-2 tracking-widest">Active in vault</p>
            </div>
          </div>
          <div className="bg-brand-yellow p-8 flex flex-col justify-between h-48 relative overflow-hidden">
            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black">Total Portfolio Value</span>
              <div className="p-2 bg-white/20 rounded-full"><ShoppingBag size={16} className="text-black" /></div>
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-black">LKR {totalRevenue.toLocaleString()}</h2>
              <p className="text-[10px] text-black/50 font-bold uppercase mt-2 tracking-widest">Estimated worth</p>
            </div>
          </div>
        </section>

        {/* Add New Product Section */}
        <section className="mb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-[2px] w-12 bg-black"></div>
            <h3 className="text-xl font-black tracking-tighter uppercase">Inventory Genesis</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Drag & Drop Area */}
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleImageUpload(e as any); }}
              onClick={() => document.getElementById('imageInput')?.click()}
              className="lg:col-span-5 bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-12 text-center group hover:bg-gray-100 transition-all cursor-pointer relative overflow-hidden min-h-[300px]"
            >
              <input 
                type="file" 
                id="imageInput" 
                className="hidden" 
                accept="image/*"
                onChange={handleImageUpload}
              />
              {formData.image ? (
                <div className="absolute inset-0">
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Change Imagery</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-20 h-20 bg-white flex items-center justify-center mb-6 shadow-sm">
                    <ArrowRight className="rotate-[-90deg] text-gray-400" size={32} />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-2">Drag and drop imagery</p>
                  <p className="text-[8px] text-gray-400 uppercase tracking-widest font-light">High-res editorial grade</p>
                  <button className="mt-8 border border-black px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                    Select Files
                  </button>
                </>
              )}
            </div>

            {/* Product Details Form */}
            <div className="lg:col-span-7 bg-white p-10 border border-gray-100 shadow-sm">
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Product Name</label>
                    <input 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-gray-200 py-2 focus:ring-0 focus:border-black placeholder:text-gray-200 text-sm font-bold uppercase tracking-tight" 
                      placeholder="e.g. SILK SLIP DRESS" 
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Retail Price (LKR)</label>
                    <input 
                      required 
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-gray-200 py-2 focus:ring-0 focus:border-black placeholder:text-gray-200 text-sm font-bold uppercase tracking-tight" 
                      placeholder="0.00" 
                      type="number"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Core Category</label>
                    <input 
                      required 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-gray-200 py-2 focus:ring-0 focus:border-black placeholder:text-gray-200 text-sm font-bold uppercase tracking-tight" 
                      placeholder="e.g. WOMEN, ACCESSORIES" 
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Item Type</label>
                    <input 
                      required 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-gray-200 py-2 focus:ring-0 focus:border-black placeholder:text-gray-200 text-sm font-bold uppercase tracking-tight" 
                      placeholder="e.g. OUTERWEAR, TOPS, DRESSES" 
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Available Size</label>
                    <input 
                      required 
                      value={formData.size}
                      onChange={(e) => setFormData({...formData, size: e.target.value})}
                      className="w-full bg-transparent border-0 border-b border-gray-200 py-2 focus:ring-0 focus:border-black placeholder:text-gray-200 text-sm font-bold uppercase tracking-tight" 
                      placeholder="S, M, L" 
                      type="text"
                    />
                  </div>
                </div>
                
                <button className="w-full bg-black text-white py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-yellow hover:text-black transition-all duration-300" type="submit">
                  Commit Product to Archive
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Existing Products Table */}
        <section className="mb-16">
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-[2px] w-12 bg-black"></div>
            <h3 className="text-xl font-black tracking-tighter uppercase">Archived Entities</h3>
          </div>
          
          <div className="bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Visual Reference</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Identity</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Category</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Type</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Size</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black">Valuation</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-black text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((product) => (
                  <tr key={product._id || product.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-4">
                      <div className="w-12 h-12 bg-gray-100 overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                      </div>
                    </td>
                    <td className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest">{product.name}</td>
                    <td className="px-8 py-4 text-[10px] font-medium uppercase tracking-widest text-gray-400">{product.category}</td>
                    <td className="px-8 py-4 text-[10px] font-medium uppercase tracking-widest text-gray-400">{product.type}</td>
                    <td className="px-8 py-4 text-[10px] font-medium uppercase tracking-widest text-gray-400">{product.size}</td>
                    <td className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest">LKR {product.price.toLocaleString()}</td>
                    <td className="px-8 py-4 text-right">
                      <button 
                        onClick={() => deleteProduct(product._id || product.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default function App() {
  const [products, setProducts, loading, dbError] = useProducts();
  const { cart, addToCart, removeFromCart } = useCart();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-yellow border-t-black rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">Initializing Architecture</p>
        </div>
      </div>
    );
  }

  if (dbError && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <X size={32} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase mb-4">Database Connection Error</h1>
          <p className="text-gray-500 text-sm mb-8">
            We're having trouble connecting to the MongoDB database. Please ensure your <strong>MONGODB_URI</strong> is correctly set in the app settings.
          </p>
          <div className="bg-gray-50 p-4 rounded text-left mb-8 overflow-x-auto">
            <code className="text-[10px] text-red-400 font-mono break-all">{dbError}</code>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] px-10 py-5 hover:bg-brand-yellow hover:text-black transition-all"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* Admin routes */}
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <DashboardPage products={products} setProducts={setProducts} />
            </ProtectedRoute>
          } />
          
          {/* Main storefront routes */}
          <Route path="/*" element={
            <>
              <Header cartCount={cart.length} />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<HomePage products={products} onAddToCart={addToCart} />} />
                  <Route path="/shop" element={<ShopPage products={products} onAddToCart={addToCart} />} />
                  <Route path="/cart" element={<CartPage cart={cart} onRemove={removeFromCart} />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}
