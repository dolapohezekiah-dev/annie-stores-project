# 👠 Annie Stores - Women's Footwear E-commerce

A modern, responsive e-commerce platform for women's shoes and sneakers built with React. Features a beautiful UI, shopping cart, wishlist, product details, and more.

![Annie Stores](https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=80)

## ✨ Features

- 🏠 **Home Page** with hero carousel and featured products
- 🔍 **Explore Page** with search and category filters
- 📦 **Product Detail Page** with image gallery, reviews, and size selection
- 🛒 **Shopping Cart** functionality
- ❤️ **Wishlist** system
- 👁️ **Quick View** modal for products
- 📱 **Fully Responsive** design (mobile, tablet, desktop)
- 💰 **Nigerian Naira (₦)** currency
- 📄 **Additional Pages**: About Us, FAQs, Contact Us

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/annie-stores.git
   cd annie-stores
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:3000` to view the application

## 📁 Project Structure

```
annie-stores/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js           # Main application component
│   ├── index.js         # Entry point
│   ├── index.css        # Tailwind CSS imports
│   └── components/      # (Optional) For component organization
├── package.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Modifying the Code

### To Change Products

Edit the `PRODUCTS` array in `src/App.js`:

```javascript
const PRODUCTS = [
  {
    id: 1,
    name: "Your Product Name",
    price: 45000, // Price in Naira
    category: "heels", // heels, sneakers, boots, sandals, flats
    images: ["image-url-1", "image-url-2", "image-url-3"],
    description: "Product description here",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.8,
    reviews: [...],
    inStock: true
  },
  // Add more products...
];
```

### To Change Colors/Theme

The app uses a rose-to-amber gradient theme. To modify:

1. Search for `rose-600`, `rose-700`, `amber-600` in `src/App.js`
2. Replace with your preferred Tailwind color classes
3. Example: Change `rose-600` to `blue-600` for a blue theme

### To Add New Pages

1. Create a new component function:
   ```javascript
   function NewPage() {
     return (
       <div>Your page content here</div>
     );
   }
   ```

2. Add navigation link in the `Header` component
3. Add routing logic in the main `AnnieStores` component

### To Modify Styling

The project uses Tailwind CSS. Common modifications:

- **Colors**: Change `bg-rose-600`, `text-rose-600`, etc.
- **Spacing**: Modify `p-4`, `m-4`, `gap-4`, etc.
- **Sizes**: Adjust `w-full`, `h-64`, etc.
- **Responsive**: Use `md:`, `lg:`, `xl:` prefixes

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🚀 Deploying to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/annie-stores",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 🌐 Other Deployment Options

- **Vercel**: Connect your GitHub repo to Vercel
- **Netlify**: Drag and drop the `build` folder or connect GitHub
- **Heroku**: Use the Heroku CLI to deploy

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👩‍💻 Author

Created with ❤️ for Annie Stores

## 📧 Contact

For questions or support, please contact:
- Email: support@anniestores.com
- Phone: +234 801 234 5678

---

**Happy Coding! 🎉**
