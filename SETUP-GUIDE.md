# 🚀 Complete Setup Guide - Annie Stores

This guide will walk you through setting up the project on your local machine and uploading it to GitHub.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Setup](#local-setup)
3. [GitHub Setup](#github-setup)
4. [Running the Project](#running-the-project)
5. [Modifying the Code](#modifying-the-code)
6. [Deployment](#deployment)

---

## ✅ Prerequisites

Before you begin, make sure you have the following installed:

### 1. **Node.js and npm**
   - Download and install from: https://nodejs.org/
   - Recommended: LTS version (v18 or higher)
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

### 2. **Git**
   - Download and install from: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version
     ```

### 3. **Code Editor**
   - Recommended: Visual Studio Code (https://code.visualstudio.com/)
   - Or any text editor of your choice

### 4. **GitHub Account**
   - Create a free account at: https://github.com/

---

## 💻 Local Setup

### Step 1: Download the Project

1. Extract the project folder to your desired location
2. Open your terminal/command prompt
3. Navigate to the project folder:
   ```bash
   cd path/to/annie-stores-project
   ```

### Step 2: Install Dependencies

Install Tailwind CSS and its dependencies:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

This will create:
- `tailwind.config.js` (already included in your project)
- `postcss.config.js` (auto-generated)

### Step 3: Install All Project Dependencies

```bash
npm install
```

This will install:
- React and React DOM
- React Scripts (Create React App)
- Lucide React (for icons)
- All other dependencies from `package.json`

### Step 4: Test the Project

Start the development server:

```bash
npm start
```

Your browser should automatically open to `http://localhost:3000`

If everything is working, you should see the Annie Stores website! 🎉

---

## 🐙 GitHub Setup

### Step 1: Create a New GitHub Repository

1. Go to https://github.com/ and log in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `annie-stores` (or your preferred name)
   - **Description**: "Annie Stores - Premium Women's Footwear E-commerce Platform"
   - **Visibility**: Choose Public or Private
   - ⚠️ **Do NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 2: Initialize Git in Your Project

Open terminal in your project folder and run:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create your first commit
git commit -m "Initial commit - Annie Stores E-commerce Platform"
```

### Step 3: Connect to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
# Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/annie-stores.git

# Verify the remote was added
git remote -v

# Push your code to GitHub (main branch)
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/annie-stores.git
git push -u origin main
```

### Step 4: Verify on GitHub

1. Go to your repository page: `https://github.com/YOUR_USERNAME/annie-stores`
2. You should see all your project files
3. Your project is now on GitHub! 🎊

---

## 🏃 Running the Project

### Development Mode

```bash
npm start
```
- Opens `http://localhost:3000`
- Auto-reloads when you save changes
- Shows errors and warnings in the console

### Build for Production

```bash
npm run build
```
- Creates optimized production files in `build/` folder
- Minifies code for faster loading
- Ready for deployment

### Test the Production Build

```bash
npm install -g serve
serve -s build
```

---

## ✏️ Modifying the Code

### 1️⃣ **Changing Products**

Open `src/App.js` and find the `PRODUCTS` array (around line 4):

```javascript
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Red Stiletto Heels",
    price: 45000, // Price in Naira
    category: "heels", // Options: heels, sneakers, boots, sandals, flats
    images: [
      "https://images.unsplash.com/photo-1...",
      // Add more image URLs
    ],
    description: "Product description here",
    sizes: [36, 37, 38, 39, 40, 41],
    rating: 4.8,
    reviews: [
      { 
        author: "Customer Name", 
        rating: 5, 
        comment: "Great shoes!", 
        date: "2024-01-15" 
      }
    ],
    inStock: true
  },
  // Add more products...
];
```

### 2️⃣ **Changing Colors/Theme**

Search for these color classes and replace:
- `rose-600` → Your primary color
- `amber-600` → Your secondary color
- `rose-50` → Light background color

Example: Change to blue theme:
- `rose-600` → `blue-600`
- `amber-600` → `sky-600`

### 3️⃣ **Changing Contact Information**

Find the `ContactPage` component in `src/App.js`:

```javascript
<p className="text-gray-700">+234 801 234 5678</p>
<p className="text-gray-700">support@anniestores.com</p>
```

Replace with your actual contact details.

### 4️⃣ **Changing Company Name/Logo**

Search for "Annie Stores" in `src/App.js` and replace all instances.

### 5️⃣ **Adding New Pages**

1. Create a new component function in `src/App.js`:

```javascript
function MyNewPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1>My New Page</h1>
      {/* Your content here */}
    </div>
  );
}
```

2. Add navigation link in the `Header` component:

```javascript
<NavLink onClick={() => setCurrentPage('my-new-page')}>
  My New Page
</NavLink>
```

3. Add routing in the main `AnnieStores` component:

```javascript
{currentPage === 'my-new-page' && <MyNewPage />}
```

---

## 🚢 Deployment Options

### Option 1: GitHub Pages (Free)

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

4. Visit: `https://YOUR_USERNAME.github.io/annie-stores`

### Option 2: Vercel (Free - Recommended)

1. Go to https://vercel.com/
2. Sign up with GitHub
3. Click "New Project"
4. Import your `annie-stores` repository
5. Click "Deploy"
6. Your site will be live in minutes!

### Option 3: Netlify (Free)

1. Go to https://www.netlify.com/
2. Sign up with GitHub
3. Click "New site from Git"
4. Choose your repository
5. Build command: `npm run build`
6. Publish directory: `build`
7. Click "Deploy site"

---

## 🔄 Updating Your GitHub Repository

After making changes to your code:

```bash
# Stage all changes
git add .

# Commit with a descriptive message
git commit -m "Add new products and update colors"

# Push to GitHub
git push origin main
```

---

## 🆘 Troubleshooting

### Issue: `npm install` fails
**Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Port 3000 already in use
**Solution:** Kill the process or use a different port:
```bash
PORT=3001 npm start
```

### Issue: Tailwind styles not working
**Solution:** Make sure you have:
1. Imported `./index.css` in `src/index.js`
2. Tailwind directives in `src/index.css`
3. Run `npm start` to restart the server

### Issue: Git push rejected
**Solution:** 
```bash
git pull origin main --rebase
git push origin main
```

---

## 📞 Need Help?

- Check the README.md for more information
- Search for error messages on Google or Stack Overflow
- Check React documentation: https://react.dev/
- Check Tailwind documentation: https://tailwindcss.com/

---

## 🎉 Congratulations!

You now have:
✅ A working React e-commerce site  
✅ Code hosted on GitHub  
✅ Knowledge to modify and deploy it  

**Happy coding!** 👨‍💻👩‍💻
