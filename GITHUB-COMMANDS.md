# 🐙 GitHub Commands Reference - Quick Guide

Essential Git and GitHub commands for managing your Annie Stores project.

---

## 📚 Initial Setup (One Time Only)

### Configure Git (First Time Setup)

```bash
# Set your name (will appear in commits)
git config --global user.name "Your Name"

# Set your email (should match your GitHub email)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### Initialize Repository

```bash
# Navigate to your project folder
cd path/to/annie-stores-project

# Initialize Git repository
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit"

# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/annie-stores.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🔄 Daily Workflow Commands

### Checking Status

```bash
# See which files have been changed
git status

# See what changes were made to files
git diff
```

### Saving Changes (Commit)

```bash
# Stage specific files
git add filename.js

# Stage all changed files
git add .

# Commit with a message
git commit -m "Describe what you changed"

# Example messages:
git commit -m "Add new products to catalog"
git commit -m "Fix cart calculation bug"
git commit -m "Update contact information"
git commit -m "Change color scheme to blue"
```

### Pushing to GitHub

```bash
# Push changes to GitHub
git push origin main

# If you get an error, try:
git pull origin main --rebase
git push origin main
```

### Getting Latest Changes

```bash
# Download and merge changes from GitHub
git pull origin main
```

---

## 🌿 Working with Branches

### Creating Branches

```bash
# Create a new branch
git branch new-feature

# Switch to the new branch
git checkout new-feature

# Create and switch in one command
git checkout -b new-feature

# Example: Create a branch for adding a new page
git checkout -b add-shipping-page
```

### Switching Branches

```bash
# Switch to main branch
git checkout main

# Switch to a different branch
git checkout branch-name

# See all branches
git branch
```

### Merging Branches

```bash
# Switch to main branch
git checkout main

# Merge feature branch into main
git merge new-feature

# Delete branch after merging
git branch -d new-feature
```

---

## 📜 Viewing History

```bash
# View commit history
git log

# View compact history
git log --oneline

# View last 5 commits
git log -5

# View changes in a specific file
git log filename.js
```

---

## ⏪ Undoing Changes

### Before Committing

```bash
# Discard changes in a specific file
git checkout -- filename.js

# Discard all changes
git checkout -- .

# Unstage a file (keep changes)
git reset filename.js

# Unstage all files (keep changes)
git reset
```

### After Committing

```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) - CAREFUL!
git reset --hard HEAD~1

# Undo a specific commit
git revert commit-hash
```

### After Pushing to GitHub

```bash
# Revert a pushed commit
git revert HEAD
git push origin main
```

---

## 🔍 Useful Commands

### View Remote Information

```bash
# See remote repositories
git remote -v

# Add a remote
git remote add origin URL

# Remove a remote
git remote remove origin

# Change remote URL
git remote set-url origin NEW_URL
```

### Cleaning Up

```bash
# Remove untracked files (CAREFUL!)
git clean -f

# Remove untracked files and directories
git clean -fd

# Preview what would be removed
git clean -n
```

### Stashing Changes

```bash
# Temporarily save changes
git stash

# List stashed changes
git stash list

# Restore stashed changes
git stash pop

# Clear all stashes
git stash clear
```

---

## 🚨 Common Issues & Solutions

### Issue: "fatal: not a git repository"
**Solution:**
```bash
git init
```

### Issue: "failed to push some refs"
**Solution:**
```bash
git pull origin main --rebase
git push origin main
```

### Issue: "Permission denied (publickey)"
**Solution:** Set up SSH key or use HTTPS URL
```bash
# Use HTTPS instead
git remote set-url origin https://github.com/USERNAME/annie-stores.git
```

### Issue: "Your branch is ahead of 'origin/main'"
**Solution:**
```bash
git push origin main
```

### Issue: "merge conflict"
**Solution:**
1. Open conflicted files
2. Look for `<<<<<<<`, `=======`, `>>>>>>>`
3. Edit to keep desired changes
4. Remove conflict markers
5. `git add filename.js`
6. `git commit -m "Resolve merge conflict"`

### Issue: Committed wrong files
**Solution:**
```bash
# Before pushing
git reset --soft HEAD~1
git reset filename.js  # Unstage specific file
git commit -m "Correct commit message"
```

---

## 📋 Commit Message Best Practices

### Good Commit Messages

✅ "Add product filtering by price range"
✅ "Fix cart total calculation bug"
✅ "Update README with setup instructions"
✅ "Change primary color from rose to blue"
✅ "Remove unused Contact component"

### Bad Commit Messages

❌ "Update"
❌ "Fix"
❌ "Changes"
❌ "asdfgh"
❌ "Testing"

### Message Format

```
Type: Brief description

- Detail 1
- Detail 2

Examples:
- feat: Add newsletter signup form
- fix: Correct price display on product cards
- docs: Update installation instructions
- style: Change button colors to match brand
- refactor: Reorganize product data structure
```

---

## 🎯 Quick Reference Cheat Sheet

```bash
# Status & Info
git status              # Check what's changed
git log                 # View commit history
git diff                # See changes

# Basic Workflow
git add .               # Stage all changes
git commit -m "msg"     # Commit with message
git push origin main    # Push to GitHub
git pull origin main    # Get latest from GitHub

# Branches
git branch              # List branches
git checkout -b name    # Create new branch
git checkout main       # Switch to main
git merge branch-name   # Merge branch

# Undo
git reset --soft HEAD~1 # Undo last commit
git checkout -- file    # Discard file changes
git stash               # Temporarily save changes

# Remote
git remote -v           # View remotes
git clone URL           # Clone repository
```

---

## 🔗 Useful Resources

- **Git Documentation:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com/
- **Interactive Git Tutorial:** https://learngitbranching.js.org/
- **Git Cheat Sheet:** https://education.github.com/git-cheat-sheet-education.pdf

---

## 💡 Pro Tips

1. **Commit Often**: Make small, frequent commits rather than large ones
2. **Pull Before Push**: Always pull latest changes before pushing
3. **Meaningful Messages**: Write clear commit messages
4. **Use .gitignore**: Don't commit node_modules or build files
5. **Branch for Features**: Create branches for new features or experiments
6. **Test Before Commit**: Make sure code works before committing

---

**Happy Coding! 🚀**
