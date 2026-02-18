# 🚀 Vercel Deployment Fix Guide - Annie Stores

Complete guide to fix common Vercel deployment issues.

---

## 🔍 Common Issues & Solutions

### Issue 1: "Command failed with exit code 1" or Build Failed

**Cause:** Missing dependencies or incorrect build configuration

**Solution A: Add craco for Create React App + Tailwind**

1. Open terminal in your project folder

2. Install CRACO (Create React App Configuration Override):
   ```bash
   npm install @craco/craco --save
   ```

3. Create `craco.config.js` in project root:
   ```javascript
   module.exports = {
     style: {
       postcss: {
         plugins: [
           require('tailwindcss'),
           require('autoprefixer'),
         ],
       },
     },
   }
   ```

4. Update `package.json` scripts:
   ```json
   "scripts": {
     "start": "craco start",
     "build": "craco build",
     "test": "craco test",
     "eject": "react-scripts eject"
   }
   ```

5. Push changes to GitHub:
   ```bash
   git add .
   git commit -m "Add CRACO for Vercel deployment"
   git push origin main
   ```

6. Redeploy on Vercel

**Solution B: Vercel Configuration File**

Create `vercel.json` in project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start",
  "installCommand": "npm install"
}
```

---

### Issue 2: "Module not found" or "Can't resolve 'lucide-react'"

**Cause:** Dependencies not properly installed on Vercel

**Solution:**

1. Delete `node_modules` and `package-lock.json` locally:
   ```bash
   rm -rf node_modules package-lock.json
   ```
   
   (Windows Command Prompt):
   ```bash
   rmdir /s node_modules
   del package-lock.json
   ```

2. Reinstall everything:
   ```bash
   npm install
   ```

3. Make sure `package.json` has all dependencies:
   ```json
   {
     "dependencies": {
       "react": "^18.2.0",
       "react-dom": "^18.2.0",
       "react-scripts": "5.0.1",
       "lucide-react": "^0.263.1"
     },
     "devDependencies": {
       "tailwindcss": "^3.4.0",
       "postcss": "^8.4.0",
       "autoprefixer": "^10.4.0",
       "@craco/craco": "^7.1.0"
     }
   }
   ```

4. Push to GitHub:
   ```bash
   git add .
   git commit -m "Fix dependencies"
   git push origin main
   ```

---

### Issue 3: Build Succeeds but Site Shows Blank Screen

**Cause:** Routing issues or missing environment variables

**Solution A: Check Browser Console**

1. Open deployed site
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Look for errors (usually red text)
5. Share the error message for specific help

**Solution B: Add Homepage to package.json**

Add this to `package.json` (replace with your actual Vercel URL):

```json
{
  "name": "annie-stores",
  "version": "1.0.0",
  "homepage": ".",
  ...
}
```

The `"homepage": "."` tells React to use relative paths.

---

### Issue 4: Can't Import Repository from GitHub

**Cause:** Repository not properly pushed or Vercel can't access it

**Solution:**

1. **Verify GitHub Upload:**
   - Go to https://github.com/YOUR_USERNAME/annie-stores
   - You should see all files including:
     - src/App.js
     - public/index.html
     - package.json
     - tailwind.config.js

2. **If files are missing, push again:**
   ```bash
   git add .
   git commit -m "Complete project upload"
   git push origin main
   ```

3. **Reconnect Vercel:**
   - Go to https://vercel.com/
   - Click "Add New" → "Project"
   - Click "Import Git Repository"
   - Select your GitHub repository
   - Click "Import"

---

### Issue 5: Vercel Settings Configuration

**Correct Vercel Settings:**

When importing to Vercel, use these settings:

```
Framework Preset: Create React App
Build Command: npm run build
Output Directory: build
Install Command: npm install
Development Command: npm start
```

**Screenshot of settings:**
```
┌─────────────────────────────────────┐
│ Framework Preset                    │
│ [Create React App ▼]                │
│                                     │
│ Build Command                       │
│ npm run build                       │
│                                     │
│ Output Directory                    │
│ build                               │
│                                     │
│ Install Command                     │
│ npm install                         │
└─────────────────────────────────────┘
```

---

## 🛠️ Complete Fix Process (Start Here)

### Step 1: Update Your Project Files

1. **Create `craco.config.js`** in project root:

```javascript
module.exports = {
  style: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
}
```

2. **Update `package.json`** (modify scripts section):

```json
{
  "name": "annie-stores",
  "version": "1.0.0",
  "homepage": ".",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "@craco/craco": "^7.1.0"
  },
  "scripts": {
    "start": "craco start",
    "build": "craco build",
    "test": "craco test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}
```

3. **Create `vercel.json`** in project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "installCommand": "npm install"
}
```

4. **Install CRACO:**
   ```bash
   npm install @craco/craco --save
   ```

5. **Test locally:**
   ```bash
   npm start
   ```
   Make sure it still works!

### Step 2: Push to GitHub

```bash
git add .
git commit -m "Add Vercel deployment configuration"
git push origin main
```

### Step 3: Deploy on Vercel

1. Go to https://vercel.com/
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. **Important:** Check these settings:
   - Framework Preset: **Create React App**
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Click "Deploy"
6. Wait 2-3 minutes for build to complete

---

## 🔧 Alternative: Deploy Build Folder Directly

If GitHub import still fails:

### Step 1: Build Locally

```bash
npm run build
```

This creates a `build/` folder with optimized files.

### Step 2: Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   cd build
   vercel
   ```

4. Follow prompts, press Enter for defaults

---

## 📋 Checklist Before Deployment

✅ All files pushed to GitHub (check on GitHub.com)
✅ `package.json` includes all dependencies
✅ `craco.config.js` created
✅ `vercel.json` created (optional but helpful)
✅ Project runs locally with `npm start`
✅ Project builds successfully with `npm run build`
✅ No errors in terminal when building

---

## 🆘 Still Not Working?

### Get Build Logs from Vercel:

1. Go to your project on Vercel
2. Click on the failed deployment
3. Click "View Build Logs"
4. Copy the error message
5. Search for the specific error online or share it for help

### Common Error Messages & Solutions:

**Error:** "npm ERR! code ERESOLVE"
**Solution:** Delete package-lock.json, run `npm install --legacy-peer-deps`

**Error:** "Module not found: Can't resolve 'tailwindcss'"
**Solution:** Add tailwindcss to dependencies, not devDependencies

**Error:** "Failed to compile"
**Solution:** Check for syntax errors in src/App.js

---

## 🎯 Quick Fix Summary

Most common fix that works 90% of the time:

```bash
# 1. Install CRACO
npm install @craco/craco --save

# 2. Create craco.config.js with the content above

# 3. Update package.json scripts to use craco

# 4. Push to GitHub
git add .
git commit -m "Fix Vercel deployment"
git push origin main

# 5. Redeploy on Vercel
```

---

## 📞 Additional Help Resources

- Vercel Docs: https://vercel.com/docs
- Create React App + Vercel: https://vercel.com/guides/deploying-react-with-vercel
- Tailwind + CRA: https://tailwindcss.com/docs/guides/create-react-app

---

**Your site will be live soon! 🚀**
