# ✏️ Code Modification Guide - Annie Stores

This guide provides detailed examples of how to modify different parts of the Annie Stores application.

---

## 📑 Table of Contents

1. [Products Management](#products-management)
2. [Styling & Theming](#styling--theming)
3. [Content Changes](#content-changes)
4. [Adding Features](#adding-features)
5. [Image Management](#image-management)

---

## 🛍️ Products Management

### Adding a New Product

**Location:** `src/App.js` - Find the `PRODUCTS` array

```javascript
const PRODUCTS = [
  // ... existing products
  {
    id: 9, // Make sure this is unique!
    name: "Gold Strappy Sandals",
    price: 38000,
    category: "sandals", // Options: heels, sneakers, boots, sandals, flats
    images: [
      "https://images.unsplash.com/photo-your-image-1",
      "https://images.unsplash.com/photo-your-image-2",
      "https://images.unsplash.com/photo-your-image-3"
    ],
    description: "Elegant gold strappy sandals perfect for special occasions.",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.7,
    reviews: [
      { 
        author: "Ada P.", 
        rating: 5, 
        comment: "Beautiful sandals!", 
        date: "2024-02-01" 
      }
    ],
    inStock: true
  }
];
```

### Editing an Existing Product

Find the product by its `id` and modify:

```javascript
{
  id: 1,
  name: "Classic Red Stiletto Heels", // Change this
  price: 50000, // Update price
  // ... other fields
}
```

### Removing a Product

Simply delete the entire product object from the array.

### Adding Product Categories

1. Add products with new category names:
```javascript
category: "wedges" // New category
```

2. The category filter will automatically include it!

---

## 🎨 Styling & Theming

### Changing the Color Scheme

#### Primary Color (Rose/Pink)

**Find and replace these classes:**

```javascript
// Old (Rose)
className="bg-rose-600"
className="text-rose-600"
className="border-rose-600"
className="hover:bg-rose-700"

// New (Blue example)
className="bg-blue-600"
className="text-blue-600"
className="border-blue-600"
className="hover:bg-blue-700"
```

#### Secondary Color (Amber/Orange)

```javascript
// Old (Amber)
className="bg-amber-600"
className="text-amber-600"

// New (Purple example)
className="bg-purple-600"
className="text-purple-600"
```

#### Gradient Colors

```javascript
// Old
className="bg-gradient-to-r from-rose-600 to-amber-600"

// New
className="bg-gradient-to-r from-blue-600 to-purple-600"
```

### Using Tailwind Custom Colors

**Option 1:** Define in `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      'brand-primary': '#1a73e8',
      'brand-secondary': '#34a853',
    },
  },
},
```

Then use in components:
```javascript
className="bg-brand-primary text-white"
```

### Changing Fonts

**Option 1:** Use Google Fonts

1. Add to `public/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

2. Update `src/index.css`:
```css
body {
  font-family: 'Poppins', sans-serif;
}
```

**Option 2:** Configure in Tailwind

In `tailwind.config.js`:
```javascript
theme: {
  extend: {
    fontFamily: {
      'sans': ['Poppins', 'sans-serif'],
      'heading': ['Montserrat', 'sans-serif'],
    },
  },
},
```

Use in components:
```javascript
className="font-heading text-4xl"
```

### Adjusting Spacing

```javascript
// Padding
className="p-4"   // 1rem (16px)
className="p-8"   // 2rem (32px)
className="p-12"  // 3rem (48px)

// Margin
className="m-4 mt-8 mb-12"

// Gap between items
className="gap-4"  // For flex/grid containers
```

### Border Radius (Roundness)

```javascript
// Sharp corners
className="rounded-none"

// Slightly rounded
className="rounded-md"

// Very rounded
className="rounded-2xl"

// Fully circular
className="rounded-full"
```

---

## 📝 Content Changes

### Changing Website Name

**Search for:** "Annie Stores"

**Replace in:**
1. `src/App.js` - Header component
2. `public/index.html` - Title tag
3. `public/manifest.json` - App name
4. `README.md` - Documentation

### Updating Contact Information

**Location:** `src/App.js` - `ContactPage` component

```javascript
function ContactPage() {
  // Find this section
  <p className="text-gray-700">+234 801 234 5678</p>
  <p className="text-gray-700">support@anniestores.com</p>
  <p className="text-gray-700">
    123 Fashion Avenue,<br />
    Victoria Island,<br />
    Lagos, Nigeria
  </p>
  
  // Replace with your info
  <p className="text-gray-700">+234 XXX XXX XXXX</p>
  <p className="text-gray-700">your-email@example.com</p>
  // ... etc
}
```

### Changing Hero Section Text

**Location:** `src/App.js` - `HomePage` component

```javascript
function HomePage({ setCurrentPage, setSelectedProduct }) {
  return (
    <div>
      <section className="relative h-[600px] overflow-hidden">
        {/* ... */}
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Step Into Style  {/* Change this */}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              Discover the perfect footwear... {/* Change this */}
            </p>
```

### Editing About Us Page

**Location:** `src/App.js` - `AboutPage` component

```javascript
function AboutPage() {
  return (
    <div>
      {/* Edit the story section */}
      <p className="text-gray-700 text-lg">
        Annie Stores was founded with... {/* Edit your story here */}
      </p>
```

### Modifying FAQs

**Location:** `src/App.js` - `FAQPage` component

```javascript
const faqs = [
  {
    question: "What sizes do you offer?",
    answer: "We offer sizes ranging from..."
  },
  // Add new FAQ
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to over 50 countries worldwide."
  }
];
```

---

## ➕ Adding Features

### Adding a New Page

**Step 1:** Create the component

```javascript
function ShippingInfoPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shipping Information</h1>
      <p className="text-gray-700">
        We offer shipping across Nigeria...
      </p>
    </div>
  );
}
```

**Step 2:** Add navigation link

In the `Header` component:
```javascript
<nav className="hidden md:flex items-center space-x-8">
  <NavLink onClick={() => setCurrentPage('home')}>Home</NavLink>
  <NavLink onClick={() => setCurrentPage('explore')}>Explore</NavLink>
  <NavLink onClick={() => setCurrentPage('shipping')}>Shipping</NavLink>
  {/* ... */}
</nav>
```

**Step 3:** Add routing

In the main `AnnieStores` component:
```javascript
{currentPage === 'shipping' && <ShippingInfoPage />}
```

### Adding a Sale Badge to Products

In the `ProductCard` component:

```javascript
function ProductCard({ product, ... }) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="relative overflow-hidden cursor-pointer">
        <img src={product.images[0]} alt={product.name} />
        
        {/* Add this sale badge */}
        {product.onSale && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
            SALE
          </div>
        )}
```

Then add `onSale: true` to products in the PRODUCTS array.

### Adding Product Filters

In the `ExplorePage` component, add price range filter:

```javascript
function ExplorePage({ products, ... }) {
  const [priceRange, setPriceRange] = useState('all');
  
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Add price filter
    let matchesPrice = true;
    if (priceRange === 'under-30k') matchesPrice = product.price < 30000;
    if (priceRange === '30k-50k') matchesPrice = product.price >= 30000 && product.price <= 50000;
    if (priceRange === 'over-50k') matchesPrice = product.price > 50000;
    
    return matchesCategory && matchesSearch && matchesPrice;
  });
  
  return (
    <div>
      {/* Add price filter buttons */}
      <div className="flex gap-3 mb-4">
        <button onClick={() => setPriceRange('all')}>All Prices</button>
        <button onClick={() => setPriceRange('under-30k')}>Under ₦30,000</button>
        <button onClick={() => setPriceRange('30k-50k')}>₦30,000 - ₦50,000</button>
        <button onClick={() => setPriceRange('over-50k')}>Over ₦50,000</button>
      </div>
```

### Adding a Newsletter Signup

Add to the `Footer` component:

```javascript
function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  
  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing: ${email}`);
    setEmail('');
  };
  
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Newsletter Section */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <form onSubmit={handleNewsletterSignup} className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-2 rounded-full text-gray-900"
            />
            <button 
              type="submit"
              className="bg-rose-600 px-6 py-2 rounded-full font-semibold hover:bg-rose-700"
            >
              Subscribe
            </button>
          </form>
        </div>
```

---

## 🖼️ Image Management

### Using Your Own Images

**Option 1:** Host on Unsplash (Free)
1. Go to https://unsplash.com/
2. Search for shoe images
3. Click on an image
4. Copy the image URL
5. Paste into the `images` array

**Option 2:** Use Local Images

1. Create `public/images` folder
2. Add your images there
3. Reference in code:

```javascript
{
  id: 1,
  images: [
    "/images/shoe1.jpg",
    "/images/shoe2.jpg",
    "/images/shoe3.jpg"
  ]
}
```

**Option 3:** Use an Image CDN

Services like:
- Cloudinary
- ImgIx
- ImageKit

### Changing Hero Carousel Images

**Location:** `src/App.js` - `HomePage` component

```javascript
const heroImages = [
  "https://your-image-url-1.jpg",
  "https://your-image-url-2.jpg",
  "https://your-image-url-3.jpg"
];
```

### Optimizing Images

For better performance:

1. Use WebP format when possible
2. Compress images (use https://tinypng.com/)
3. Resize to appropriate dimensions
4. Add `loading="lazy"` to images:

```javascript
<img 
  src={image} 
  alt={product.name}
  loading="lazy"
  className="w-full h-64 object-cover"
/>
```

---

## 🔧 Advanced Modifications

### Changing Currency Symbol

**Find:** `₦` (Naira symbol)
**Replace with:** `$`, `€`, `£`, etc.

Or make it configurable:

```javascript
const CURRENCY = '₦';

// Use in components
<p className="text-rose-600 font-bold text-xl">
  {CURRENCY}{product.price.toLocaleString()}
</p>
```

### Adding Animations

**Example:** Add hover animation to product cards

```javascript
<div className="group bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
  {/* Product card content */}
</div>
```

### Making the Site Multi-language

1. Create translation object:

```javascript
const TRANSLATIONS = {
  en: {
    home: 'Home',
    explore: 'Explore',
    cart: 'Cart',
  },
  fr: {
    home: 'Accueil',
    explore: 'Explorer',
    cart: 'Panier',
  }
};

const [language, setLanguage] = useState('en');
```

2. Use in components:
```javascript
<NavLink>{TRANSLATIONS[language].home}</NavLink>
```

---

## 💡 Tips & Best Practices

### Before Modifying:
1. ✅ Always save a backup of your working code
2. ✅ Test changes in development before deploying
3. ✅ Commit to Git frequently: `git commit -m "Description of changes"`
4. ✅ Use descriptive variable and function names

### Testing Your Changes:
1. Save your file (`Ctrl+S` or `Cmd+S`)
2. Check the browser - it should auto-reload
3. Check the browser console for errors (`F12` → Console tab)
4. Test on mobile view (responsive design)

### Debugging:
- Use `console.log()` to check variable values
- Check browser DevTools (F12)
- Read error messages carefully

---

## 📞 Need More Help?

- React Documentation: https://react.dev/
- Tailwind CSS Docs: https://tailwindcss.com/docs
- JavaScript Reference: https://developer.mozilla.org/

---

**Happy Customizing! 🎨**
