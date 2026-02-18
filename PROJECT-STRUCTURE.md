# 📂 Annie Stores Project Structure

Complete overview of all files and folders in the project.

---

## 🗂️ Directory Tree

```
annie-stores-project/
│
├── 📁 public/                          # Static files (served directly)
│   ├── index.html                      # Main HTML template
│   ├── manifest.json                   # PWA configuration
│   └── favicon.ico                     # Website icon (add your own)
│
├── 📁 src/                             # Source code (React components)
│   ├── App.js                          # Main application component (ALL CODE IS HERE)
│   ├── index.js                        # Entry point for React
│   └── index.css                       # Tailwind CSS imports & global styles
│
├── 📁 node_modules/                    # Dependencies (auto-generated, don't edit)
│
├── .gitignore                          # Files to ignore in Git
├── package.json                        # Project dependencies & scripts
├── package-lock.json                   # Locked dependency versions (auto-generated)
├── tailwind.config.js                  # Tailwind CSS configuration
├── postcss.config.js                   # PostCSS configuration
│
├── 📄 README.md                        # Project overview & quick start
├── 📄 SETUP-GUIDE.md                   # Detailed setup instructions
├── 📄 MODIFICATION-GUIDE.md            # How to modify the code
└── 📄 GITHUB-COMMANDS.md               # Git/GitHub reference
```

---

## 📝 File Descriptions

### 🌐 Public Folder

#### `public/index.html`
- The main HTML file
- Contains the `<div id="root">` where React renders
- Includes meta tags for SEO
- **When to edit:** Adding analytics, changing page title, adding external scripts

#### `public/manifest.json`
- PWA (Progressive Web App) configuration
- Defines app name, icons, theme colors
- **When to edit:** Changing app name or theme color

#### `public/favicon.ico`
- Website icon that appears in browser tabs
- **Replace this:** Add your own 32x32px or 64x64px .ico file

---

### ⚛️ Source Folder (src/)

#### `src/App.js` ⭐ **MAIN FILE**
This is where 95% of your code lives! Contains:

**Components:**
- `AnnieStores` - Main app wrapper
- `Header` - Navigation bar
- `HomePage` - Landing page with hero carousel
- `ExplorePage` - Product catalog with filters
- `ProductDetailPage` - Individual product view
- `ProductCard` - Reusable product card
- `QuickViewModal` - Product preview popup
- `AboutPage` - Company information
- `FAQPage` - Frequently asked questions
- `ContactPage` - Contact form
- `Footer` - Site footer

**Data:**
- `PRODUCTS` array - All product data (line ~4)

**State Management:**
- Shopping cart
- Wishlist
- Page navigation
- Product selection

**When to edit:**
- Adding/removing products → Edit `PRODUCTS` array
- Changing colors → Find and replace color classes
- Adding pages → Create new component function
- Modifying content → Edit component JSX

#### `src/index.js`
- Entry point for React application
- Renders the App component
- **Rarely needs editing**

#### `src/index.css`
- Tailwind CSS directives (`@tailwind base;` etc.)
- Global CSS styles
- Custom scrollbar styling
- **When to edit:** Adding global styles or custom CSS

---

### ⚙️ Configuration Files

#### `package.json`
- Lists all project dependencies
- Defines npm scripts (`start`, `build`, `test`)
- Contains project metadata
- **When to edit:** 
  - Adding new packages: `npm install package-name`
  - Changing app name
  - Adding deployment scripts

#### `tailwind.config.js`
- Tailwind CSS configuration
- Define custom colors, fonts, spacing
- **When to edit:** 
  - Adding custom colors
  - Configuring theme
  - Adding custom utilities

#### `postcss.config.js`
- PostCSS configuration (required for Tailwind)
- **Rarely needs editing**

#### `.gitignore`
- Files/folders Git should ignore
- Prevents committing node_modules, build files
- **Rarely needs editing**

---

## 📚 Documentation Files

### `README.md`
- Project overview
- Quick start guide
- Features list
- Deployment options
- **Audience:** Anyone viewing your GitHub repo

### `SETUP-GUIDE.md` ⭐ **START HERE**
- Step-by-step setup instructions
- Prerequisites checklist
- Local development setup
- GitHub setup and deployment
- Troubleshooting
- **Audience:** First-time users setting up the project

### `MODIFICATION-GUIDE.md` ⭐ **FOR CUSTOMIZATION**
- Detailed code modification examples
- How to change products, colors, content
- Adding new features
- Code snippets and examples
- **Audience:** Developers modifying the code

### `GITHUB-COMMANDS.md`
- Git command reference
- Common workflows
- Troubleshooting Git issues
- **Audience:** Developers using Git/GitHub

---

## 🎯 Quick Location Guide

### "Where do I...?"

**Add/edit products?**
→ `src/App.js` - Find `PRODUCTS` array (line ~4)

**Change colors?**
→ `src/App.js` - Search for color classes (rose-600, amber-600)

**Edit contact info?**
→ `src/App.js` - Find `ContactPage` component

**Change website name?**
→ `src/App.js`, `public/index.html`, `package.json`

**Modify the home page hero?**
→ `src/App.js` - Find `HomePage` component

**Add a new page?**
→ `src/App.js` - Create new component function

**Change global styles?**
→ `src/index.css`

**Add custom colors to Tailwind?**
→ `tailwind.config.js` - `theme.extend.colors`

**Install new packages?**
→ Run `npm install package-name`

**View/edit dependencies?**
→ `package.json`

---

## 🔍 Understanding the Code Flow

### 1. **Application Starts**
```
public/index.html 
    ↓
src/index.js (renders React)
    ↓
src/App.js (main component)
```

### 2. **Component Hierarchy**
```
AnnieStores (main wrapper)
    ├── Header (navigation)
    ├── HomePage (when currentPage === 'home')
    ├── ExplorePage (when currentPage === 'explore')
    │   └── ProductCard (for each product)
    ├── ProductDetailPage (when product selected)
    ├── AboutPage (when currentPage === 'about')
    ├── FAQPage (when currentPage === 'faq')
    ├── ContactPage (when currentPage === 'contact')
    ├── QuickViewModal (when quickViewProduct is set)
    └── Footer
```

### 3. **State Management**
```javascript
// In AnnieStores component:
const [currentPage, setCurrentPage] = useState('home');
const [cart, setCart] = useState([]);
const [wishlist, setWishlist] = useState([]);
const [selectedProduct, setSelectedProduct] = useState(null);
const [quickViewProduct, setQuickViewProduct] = useState(null);
```

---

## 🎨 Styling System

### Tailwind CSS Classes
All styling uses Tailwind utility classes:

```javascript
className="bg-rose-600 text-white px-4 py-2 rounded-full"
```

**Breakdown:**
- `bg-rose-600` - Background color
- `text-white` - Text color
- `px-4` - Horizontal padding
- `py-2` - Vertical padding
- `rounded-full` - Fully rounded corners

### Custom Colors (defined in tailwind.config.js)
- Primary: `rose-600` (#e11d48)
- Secondary: `amber-600` (#f59e0b)

---

## 📦 Dependencies

### Core (package.json)

**React Ecosystem:**
- `react` - Core React library
- `react-dom` - React DOM rendering
- `react-scripts` - Create React App scripts

**UI Components:**
- `lucide-react` - Icon library

**Build Tools:**
- `tailwindcss` - Utility-first CSS framework
- `postcss` - CSS processing
- `autoprefixer` - Add vendor prefixes

---

## 🚀 Build & Deploy Files

### Development
```bash
npm start
```
Creates: Development server on localhost:3000

### Production
```bash
npm run build
```
Creates: `build/` folder with optimized files
- `build/index.html`
- `build/static/js/` - Bundled JavaScript
- `build/static/css/` - Bundled CSS

---

## 💡 Best Practices

### ✅ DO:
- Keep all component code in `src/App.js`
- Use Tailwind classes for styling
- Commit changes regularly to Git
- Test changes before pushing to GitHub
- Read the documentation files

### ❌ DON'T:
- Edit `node_modules/` folder
- Commit `node_modules/` to Git
- Edit auto-generated files (`package-lock.json`)
- Make changes directly on GitHub (use local dev)

---

## 🎓 Learning Path

**If you're new to this project:**

1. **Start here:** Read `SETUP-GUIDE.md`
2. **Get it running:** Follow setup instructions
3. **Make small changes:** Read `MODIFICATION-GUIDE.md`
4. **Learn Git:** Read `GITHUB-COMMANDS.md`
5. **Experiment:** Try modifying colors, adding products
6. **Build features:** Add new pages, components

---

## 📞 Quick Help

**Problem:** Code not working after changes
**Solution:** Check browser console (F12) for errors

**Problem:** Tailwind classes not applying
**Solution:** Restart dev server (`Ctrl+C`, then `npm start`)

**Problem:** Can't find where to edit something
**Solution:** Use `Ctrl+F` to search in `src/App.js`

**Problem:** Git/GitHub errors
**Solution:** Check `GITHUB-COMMANDS.md` troubleshooting section

---

**Now you understand the complete project structure! 🎉**
