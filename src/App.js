import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Heart, X, Menu as MenuIcon, Phone, Mail, MapPin, Search } from 'lucide-react';

// Sample product data with Nigerian female footwear
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Red Stiletto Heels",
    price: 45000,
    category: "heels",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80"
    ],
    description: "Elegant red stiletto heels perfect for special occasions. Crafted with premium leather and featuring a comfortable cushioned insole. These heels add sophistication to any outfit.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.8,
    reviews: [
      { author: "Chioma A.", rating: 5, comment: "Absolutely gorgeous! Very comfortable for heels.", date: "2024-01-15" },
      { author: "Ngozi M.", rating: 4, comment: "Beautiful shoes, true to size.", date: "2024-01-10" },
      { author: "Funmi O.", rating: 5, comment: "Perfect for my wedding! Highly recommend.", date: "2024-01-05" }
    ],
    inStock: true
  },
  {
    id: 2,
    name: "White Leather Sneakers",
    price: 32000,
    category: "sneakers",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80"
    ],
    description: "Classic white leather sneakers with a minimalist design. Perfect for everyday wear, these sneakers offer both style and comfort with breathable lining and cushioned soles.",
    sizes: [36, 37, 38, 39, 40, 41, 42],
    rating: 4.9,
    reviews: [
      { author: "Amaka B.", rating: 5, comment: "Super comfortable and stylish!", date: "2024-01-20" },
      { author: "Blessing K.", rating: 5, comment: "Best sneakers I've bought this year.", date: "2024-01-18" },
      { author: "Tolu S.", rating: 4, comment: "Great quality, runs a bit large.", date: "2024-01-12" }
    ],
    inStock: true
  },
  {
    id: 3,
    name: "Black Ankle Boots",
    price: 52000,
    category: "boots",
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      "https://images.unsplash.com/photo-1605733513597-8c845cb6fd1c?w=800&q=80"
    ],
    description: "Sophisticated black ankle boots with a block heel. Perfect for the office or casual outings. Features a side zipper for easy wear and premium leather construction.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.7,
    reviews: [
      { author: "Grace I.", rating: 5, comment: "Very stylish and comfortable!", date: "2024-01-22" },
      { author: "Kemi L.", rating: 4, comment: "Nice boots, good quality leather.", date: "2024-01-14" }
    ],
    inStock: true
  },
  {
    id: 4,
    name: "Pink Canvas Sneakers",
    price: 28000,
    category: "sneakers",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
    ],
    description: "Trendy pink canvas sneakers with white rubber soles. Lightweight and breathable, perfect for casual wear and daily activities. Easy to clean and maintain.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.6,
    reviews: [
      { author: "Jennifer O.", rating: 5, comment: "Love the color! Very cute.", date: "2024-01-19" },
      { author: "Sarah N.", rating: 4, comment: "Comfortable and trendy.", date: "2024-01-11" }
    ],
    inStock: true
  },
  {
    id: 5,
    name: "Brown Strappy Sandals",
    price: 35000,
    category: "sandals",
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80",
      "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=800&q=80",
      "https://images.unsplash.com/photo-1626244961099-094a41e50c59?w=800&q=80"
    ],
    description: "Elegant brown strappy sandals with a comfortable wedge heel. Perfect for summer outings and events. Features adjustable ankle straps for a custom fit.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.5,
    reviews: [
      { author: "Mercy A.", rating: 5, comment: "Perfect for summer!", date: "2024-01-16" },
      { author: "Rita M.", rating: 4, comment: "Nice sandals, very comfortable.", date: "2024-01-09" }
    ],
    inStock: true
  },
  {
    id: 6,
    name: "Navy Blue Pumps",
    price: 42000,
    category: "heels",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      "https://images.unsplash.com/photo-1596702842480-48eed3da0d0a?w=800&q=80",
      "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=800&q=80"
    ],
    description: "Classic navy blue pumps with pointed toe design. Versatile and elegant, suitable for both professional and formal settings. Made with soft leather for all-day comfort.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.7,
    reviews: [
      { author: "Ada E.", rating: 5, comment: "Perfect for work!", date: "2024-01-21" },
      { author: "Chidinma P.", rating: 4, comment: "Beautiful color and fit.", date: "2024-01-13" }
    ],
    inStock: true
  },
  {
    id: 7,
    name: "Leopard Print Flats",
    price: 25000,
    category: "flats",
    images: [
      "https://images.unsplash.com/photo-1603808033587-ccde6f52610b?w=800&q=80",
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80",
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80"
    ],
    description: "Trendy leopard print flats with a comfortable cushioned footbed. Add a wild touch to any outfit while keeping your feet happy all day long.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.4,
    reviews: [
      { author: "Nneka S.", rating: 4, comment: "Fun and comfortable!", date: "2024-01-17" },
      { author: "Victoria T.", rating: 5, comment: "Love these flats!", date: "2024-01-08" }
    ],
    inStock: true
  },
  {
    id: 8,
    name: "Gold Metallic Heels",
    price: 48000,
    category: "heels",
    images: [
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80"
    ],
    description: "Stunning gold metallic heels that shine and sparkle. Perfect for parties and special events. Features a slim heel and elegant ankle strap.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.9,
    reviews: [
      { author: "Ifeoma K.", rating: 5, comment: "Absolutely stunning!", date: "2024-01-23" },
      { author: "Patience L.", rating: 5, comment: "Got so many compliments!", date: "2024-01-15" }
    ],
    inStock: true
  }
];

// Main App Component
export default function AnnieStores() {
  // State to track current page navigation
  const [currentPage, setCurrentPage] = useState('home');
  
  // State to manage shopping cart items
  const [cart, setCart] = useState([]);
  
  // State to manage wishlist items
  const [wishlist, setWishlist] = useState([]);
  
  // State to control quick view modal visibility
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  // State to track selected product for detail page
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // State to control mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Function to add item to cart
  const addToCart = (product, size) => {
    setCart([...cart, { ...product, size, cartId: Date.now() }]);
  };

  // Function to remove item from cart
  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  // Function to toggle wishlist items
  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  // Calculate total cart value
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Render different pages based on currentPage state
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* Header Component */}
      <Header 
        cartCount={cart.length}
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Area - Conditionally render based on current page */}
      {currentPage === 'home' && (
        <HomePage 
          setCurrentPage={setCurrentPage}
          setSelectedProduct={setSelectedProduct}
        />
      )}
      
      {currentPage === 'explore' && (
        <ExplorePage 
          products={PRODUCTS}
          setQuickViewProduct={setQuickViewProduct}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          setSelectedProduct={setSelectedProduct}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'product-detail' && selectedProduct && (
        <ProductDetailPage 
          product={selectedProduct}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'faq' && <FAQPage />}
      {currentPage === 'contact' && <ContactPage />}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          addToCart={addToCart}
          setSelectedProduct={setSelectedProduct}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Footer Component */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

// Header Component with Navigation
function Header({ cartCount, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => setCurrentPage('home')}
          >
            <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              Annie Stores
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink onClick={() => setCurrentPage('home')}>Home</NavLink>
            <NavLink onClick={() => setCurrentPage('explore')}>Explore</NavLink>
            <NavLink onClick={() => setCurrentPage('about')}>About Us</NavLink>
            <NavLink onClick={() => setCurrentPage('faq')}>FAQs</NavLink>
            <NavLink onClick={() => setCurrentPage('contact')}>Contact Us</NavLink>
          </nav>

          {/* Cart Icon */}
          <div className="flex items-center space-x-4">
            <button className="relative p-2 hover:bg-rose-50 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6 text-rose-600" />
              {/* Cart item count badge */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 hover:bg-rose-50 rounded-full transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <MenuIcon className="w-6 h-6 text-rose-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-rose-100">
          <nav className="px-4 py-4 space-y-2">
            <MobileNavLink onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}>
              Home
            </MobileNavLink>
            <MobileNavLink onClick={() => { setCurrentPage('explore'); setMobileMenuOpen(false); }}>
              Explore
            </MobileNavLink>
            <MobileNavLink onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }}>
              About Us
            </MobileNavLink>
            <MobileNavLink onClick={() => { setCurrentPage('faq'); setMobileMenuOpen(false); }}>
              FAQs
            </MobileNavLink>
            <MobileNavLink onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }}>
              Contact Us
            </MobileNavLink>
          </nav>
        </div>
      )}
    </header>
  );
}

// Desktop Navigation Link Component
function NavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-gray-700 hover:text-rose-600 font-medium transition-colors relative group"
    >
      {children}
      {/* Animated underline on hover */}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-600 group-hover:w-full transition-all duration-300"></span>
    </button>
  );
}

// Mobile Navigation Link Component
function MobileNavLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors"
    >
      {children}
    </button>
  );
}

// Home Page Component
function HomePage({ setCurrentPage, setSelectedProduct }) {
  // State for hero carousel current slide
  const [heroSlide, setHeroSlide] = useState(0);
  
  // Hero carousel images
  const heroImages = [
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=80",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&q=80",
    "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=1200&q=80"
  ];

  // Auto-advance hero carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Featured products for home page showcase
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero Section with Carousel */}
      <section className="relative h-[600px] overflow-hidden">
        {/* Carousel Images */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === heroSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={image} 
              alt={`Hero ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}

        {/* Hero Content Overlay */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              Step Into Style
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-delay">
              Discover the perfect footwear for every occasion at Annie Stores
            </p>
            <button
              onClick={() => setCurrentPage('explore')}
              className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Carousel Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setHeroSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === heroSlide ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
          Featured Collection
        </h2>
        
        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="group cursor-pointer"
              onClick={() => {
                setSelectedProduct(product);
                setCurrentPage('product-detail');
              }}
            >
              {/* Product Image Container */}
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img 
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <button className="w-full bg-white text-rose-600 py-2 rounded-full font-semibold hover:bg-rose-600 hover:text-white transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="mt-4">
                <h3 className="font-semibold text-lg text-gray-800 group-hover:text-rose-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-rose-600 font-bold text-xl mt-2">
                  ₦{product.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setCurrentPage('explore')}
            className="bg-gradient-to-r from-rose-600 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
          >
            View All Products
          </button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gradient-to-r from-rose-100 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Shop With Us
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
              <p className="text-gray-600">Premium footwear from trusted brands and manufacturers</p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Customer Satisfaction</h3>
              <p className="text-gray-600">We prioritize your happiness with every purchase</p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable shipping across Nigeria</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Explore Page Component with Product Grid
function ExplorePage({ products, setQuickViewProduct, toggleWishlist, wishlist, setSelectedProduct, setCurrentPage }) {
  // State for category filter
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // State for search query
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get unique categories from products
  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
        Explore Our Collection
      </h1>

      {/* Search and Filter Section */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for shoes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-rose-200 focus:border-rose-600 outline-none transition-colors"
          />
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-rose-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-rose-50 border border-rose-200'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickViewProduct}
            onToggleWishlist={toggleWishlist}
            isInWishlist={wishlist.some(item => item.id === product.id)}
            setSelectedProduct={setSelectedProduct}
            setCurrentPage={setCurrentPage}
          />
        ))}
      </div>

      {/* No Results Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-xl">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

// Product Card Component
function ProductCard({ product, onQuickView, onToggleWishlist, isInWishlist, setSelectedProduct, setCurrentPage }) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Product Image */}
      <div 
        className="relative overflow-hidden cursor-pointer"
        onClick={() => {
          setSelectedProduct(product);
          setCurrentPage('product-detail');
        }}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${isInWishlist ? 'fill-rose-600 text-rose-600' : 'text-gray-600'}`}
          />
        </button>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-white text-rose-600 px-6 py-2 rounded-full font-semibold hover:bg-rose-600 hover:text-white transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 
          className="font-semibold text-lg text-gray-800 mb-2 cursor-pointer hover:text-rose-600 transition-colors"
          onClick={() => {
            setSelectedProduct(product);
            setCurrentPage('product-detail');
          }}
        >
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
        </div>

        {/* Price */}
        <p className="text-rose-600 font-bold text-xl">
          ₦{product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
}

// Quick View Modal Component
function QuickViewModal({ product, onClose, addToCart, setSelectedProduct, setCurrentPage }) {
  // State for selected size in quick view
  const [selectedSize, setSelectedSize] = useState(null);
  
  // State for current image in quick view gallery
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Handle add to cart from quick view
  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
      alert('Added to cart!');
    } else {
      alert('Please select a size');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Quick View</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div>
            <div className="relative rounded-xl overflow-hidden mb-4">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              
              {/* Image Navigation Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => 
                      prev === 0 ? product.images.length - 1 : prev - 1
                    )}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => 
                      prev === product.images.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-1 rounded-lg overflow-hidden border-2 transition-all ${
                    currentImageIndex === index ? 'border-rose-600' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h3>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="ml-2 text-gray-600">({product.reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <p className="text-4xl font-bold text-rose-600 mb-6">
              ₦{product.price.toLocaleString()}
            </p>

            {/* Description */}
            <p className="text-gray-600 mb-6">{product.description}</p>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Select Size
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? 'bg-rose-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full bg-rose-600 text-white py-3 rounded-full font-semibold hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              
              <button
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('product-detail');
                  onClose();
                }}
                className="w-full bg-gray-100 text-gray-800 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                View Full Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Product Detail Page Component
function ProductDetailPage({ product, addToCart, toggleWishlist, wishlist, setCurrentPage }) {
  // State for selected size
  const [selectedSize, setSelectedSize] = useState(null);
  
  // State for current image in gallery
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // State for active tab (description/reviews)
  const [activeTab, setActiveTab] = useState('description');

  // Handle add to cart
  const handleAddToCart = () => {
    if (selectedSize) {
      addToCart(product, selectedSize);
      alert('Added to cart successfully!');
    } else {
      alert('Please select a size first');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb Navigation */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-600">
        <button 
          onClick={() => setCurrentPage('home')}
          className="hover:text-rose-600 transition-colors"
        >
          Home
        </button>
        <span>/</span>
        <button 
          onClick={() => setCurrentPage('explore')}
          className="hover:text-rose-600 transition-colors"
        >
          Explore
        </button>
        <span>/</span>
        <span className="text-rose-600">{product.name}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery Section */}
        <div>
          {/* Main Image */}
          <div className="relative rounded-2xl overflow-hidden mb-4 bg-gray-100">
            <img
              src={product.images[currentImageIndex]}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
            
            {/* Image Navigation Arrows */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex((prev) => 
                    prev === 0 ? product.images.length - 1 : prev - 1
                  )}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => 
                    prev === product.images.length - 1 ? 0 : prev + 1
                  )}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          <div className="grid grid-cols-3 gap-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`rounded-xl overflow-hidden border-2 transition-all ${
                  currentImageIndex === index 
                    ? 'border-rose-600 shadow-lg' 
                    : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-32 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information Section */}
        <div>
          {/* Product Title */}
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
          
          {/* Rating and Reviews */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating) 
                      ? 'fill-amber-400 text-amber-400' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviews.length} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-8">
            <p className="text-5xl font-bold text-rose-600">
              ₦{product.price.toLocaleString()}
            </p>
            <p className="text-green-600 mt-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
              In Stock
            </p>
          </div>

          {/* Short Description */}
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-700 mb-4">
              Select Size
            </label>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    selectedSize === size
                      ? 'bg-rose-600 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  EU {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="w-full bg-rose-600 text-white py-4 rounded-full font-semibold text-lg hover:bg-rose-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
            
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-full py-4 rounded-full font-semibold text-lg transition-all border-2 flex items-center justify-center gap-2 ${
                wishlist.some(item => item.id === product.id)
                  ? 'bg-rose-50 border-rose-600 text-rose-600'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-rose-600 hover:text-rose-600'
              }`}
            >
              <Heart className={wishlist.some(item => item.id === product.id) ? 'fill-current' : ''} />
              {wishlist.some(item => item.id === product.id) ? 'In Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          {/* Product Features */}
          <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-3">Product Features</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">•</span>
                <span>Premium quality leather construction</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">•</span>
                <span>Comfortable cushioned insole</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">•</span>
                <span>Durable rubber outsole</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-600 mt-1">•</span>
                <span>Easy to clean and maintain</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tabs Section (Description & Reviews) */}
      <div className="mt-16">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'description' ? 'text-rose-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Description
              {activeTab === 'description' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 px-2 font-semibold transition-colors relative ${
                activeTab === 'reviews' ? 'text-rose-600' : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Reviews ({product.reviews.length})
              {activeTab === 'reviews' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600"></span>
              )}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'description' && (
          <div className="prose max-w-none">
            <h3 className="text-2xl font-bold mb-4">Product Description</h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              {product.description}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              These shoes are crafted with attention to detail and designed to provide both style and comfort. 
              Whether you're heading to work, a special event, or a casual outing, these shoes will complement 
              your outfit perfectly.
            </p>
            <h4 className="text-xl font-semibold mt-6 mb-3">Care Instructions</h4>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Clean with a soft, damp cloth</li>
              <li>Store in a cool, dry place</li>
              <li>Use shoe trees to maintain shape</li>
              <li>Apply leather conditioner regularly</li>
              <li>Avoid prolonged exposure to water</li>
            </ul>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
            
            {/* Reviews List */}
            <div className="space-y-6">
              {product.reviews.map((review, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  {/* Review Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-lg">{review.author}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Review Comment */}
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// About Us Page Component
function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
        About Annie Stores
      </h1>
      
      <div className="prose max-w-none">
        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden mb-8">
          <img 
            src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&q=80"
            alt="Annie Stores"
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Story Section */}
        <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Story</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Annie Stores was founded with a simple mission: to provide Nigerian women with access to high-quality, 
            stylish footwear that combines comfort with elegance. What started as a small boutique has grown into 
            one of Nigeria's most trusted online destinations for premium women's shoes and sneakers.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            We believe that every woman deserves to feel confident and comfortable in her shoes. That's why we 
            carefully curate our collection to include only the finest footwear from trusted manufacturers, 
            ensuring that every pair meets our high standards for quality, style, and comfort.
          </p>
        </div>

        {/* Values Section */}
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Values</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-rose-600">Quality First</h3>
            <p className="text-gray-700">
              We source only premium materials and work with reputable manufacturers to ensure every shoe 
              meets our exacting standards.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-amber-600">Customer Satisfaction</h3>
            <p className="text-gray-700">
              Your happiness is our priority. We go above and beyond to ensure you love your purchase and 
              have an exceptional shopping experience.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-rose-600">Style & Comfort</h3>
            <p className="text-gray-700">
              We believe you shouldn't have to choose between looking good and feeling good. Our shoes 
              deliver both.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-amber-600">Fast Delivery</h3>
            <p className="text-gray-700">
              We understand you're excited about your new shoes. That's why we offer quick and reliable 
              shipping across Nigeria.
            </p>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-rose-600 to-amber-600 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg leading-relaxed">
            To empower Nigerian women to step confidently into every day by providing them with beautiful, 
            comfortable, and high-quality footwear that enhances their unique style and personality.
          </p>
        </div>
      </div>
    </div>
  );
}

// FAQ Page Component
function FAQPage() {
  // State to track which FAQ is expanded
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  // FAQ data
  const faqs = [
    {
      question: "What sizes do you offer?",
      answer: "We offer sizes ranging from EU 36 to EU 42, covering most women's shoe sizes. Each product page lists the available sizes for that specific item. If you're unsure about sizing, please refer to our size guide or contact us for assistance."
    },
    {
      question: "How long does delivery take?",
      answer: "Delivery typically takes 3-7 business days within Lagos and 5-10 business days for other states in Nigeria. We'll send you tracking information once your order ships so you can monitor its progress."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns within 14 days of delivery for unworn items in their original packaging. The shoes must be in perfect condition with all tags attached. Please contact our customer service team to initiate a return."
    },
    {
      question: "Do you offer cash on delivery?",
      answer: "Yes, we offer cash on delivery (COD) for orders within Nigeria. You can pay in Naira when your order is delivered to your doorstep. We also accept bank transfers and online payments."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive an email with a tracking number. You can use this number to track your package on our website or through the courier's website. You can also contact our customer service for updates."
    },
    {
      question: "Are the shoes authentic?",
      answer: "Absolutely! We source all our footwear directly from trusted manufacturers and authorized distributors. Every pair is 100% authentic and comes with a quality guarantee."
    },
    {
      question: "Can I exchange my shoes for a different size?",
      answer: "Yes, we offer size exchanges for unworn items within 14 days of delivery, subject to availability. Please contact our customer service team to arrange an exchange."
    },
    {
      question: "Do you ship outside Nigeria?",
      answer: "Currently, we only ship within Nigeria. However, we're working on expanding our shipping coverage to other African countries in the near future. Stay tuned for updates!"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
        Frequently Asked Questions
      </h1>
      
      <p className="text-center text-gray-600 mb-12 text-lg">
        Find answers to common questions about shopping at Annie Stores
      </p>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden transition-all"
          >
            {/* Question Button */}
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
              className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-rose-50 transition-colors"
            >
              <span className="font-semibold text-lg text-gray-800">
                {faq.question}
              </span>
              <ChevronRight 
                className={`w-6 h-6 text-rose-600 transition-transform ${
                  expandedFAQ === index ? 'rotate-90' : ''
                }`}
              />
            </button>
            
            {/* Answer (conditionally rendered) */}
            {expandedFAQ === index && (
              <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Still Have Questions Section */}
      <div className="mt-12 bg-gradient-to-r from-rose-600 to-amber-600 rounded-xl p-8 text-white text-center">
        <h2 className="text-2xl font-bold mb-3">Still Have Questions?</h2>
        <p className="mb-6">
          Our customer service team is here to help! Contact us and we'll get back to you as soon as possible.
        </p>
        <button
          onClick={() => window.scrollTo(0, 0)}
          className="bg-white text-rose-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}

// Contact Us Page Component
function ContactPage() {
  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
        Contact Us
      </h1>
      
      <p className="text-center text-gray-600 mb-12 text-lg">
        We'd love to hear from you! Send us a message and we'll respond as soon as possible.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Send Us a Message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-rose-600 outline-none transition-colors"
                placeholder="Enter your name"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-rose-600 outline-none transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Subject Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-rose-600 outline-none transition-colors"
                placeholder="What is this about?"
              />
            </div>

            {/* Message Textarea */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-rose-600 outline-none transition-colors resize-none"
                placeholder="Tell us how we can help you..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-600 to-amber-600 text-white py-3 rounded-full font-semibold hover:shadow-xl transition-all"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-8">
          {/* Contact Details Card */}
          <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Get In Touch</h2>
            
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Phone</h3>
                  <p className="text-gray-700">+234 801 234 5678</p>
                  <p className="text-gray-700">+234 809 876 5432</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Email</h3>
                  <p className="text-gray-700">support@anniestores.com</p>
                  <p className="text-gray-700">info@anniestores.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Address</h3>
                  <p className="text-gray-700">
                    123 Fashion Avenue,<br />
                    Victoria Island,<br />
                    Lagos, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Business Hours</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-medium">Monday - Friday</span>
                <span className="text-gray-700">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-medium">Saturday</span>
                <span className="text-gray-700">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium">Sunday</span>
                <span className="text-gray-700">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Footer Component
function Footer({ setCurrentPage }) {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Column */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-rose-400 to-amber-400 bg-clip-text text-transparent">
              Annie Stores
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Your premier destination for quality women's footwear in Nigeria. Style meets comfort.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => setCurrentPage('home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('explore')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Explore
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => setCurrentPage('faq')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +234 801 234 5678
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                info@anniestores.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>123 Fashion Avenue, Victoria Island, Lagos</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Annie Stores. All rights reserved. Made with ❤️ in Nigeria.</p>
        </div>
      </div>
    </footer>
  );
}

// Custom CSS for animations
const styles = `
  @keyframes fade-in {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fade-in {
    animation: fade-in 1s ease-out;
  }

  .animate-fade-in-delay {
    animation: fade-in 1s ease-out 0.3s both;
  }
`;

// Inject styles into document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
