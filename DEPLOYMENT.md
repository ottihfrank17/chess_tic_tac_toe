# 🚀 GitHub Deployment Guide

Follow these steps to deploy your Chess Tic-Tac-Toe game on GitHub:

## Step 1: Initialize Git Repository

Open PowerShell in the project folder and run:

```powershell
cd c:\Users\User\Desktop\project\chess_tic_tac_toe
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
git add .
git commit -m "Initial commit: Chess Tic-Tac-Toe game with AI, sounds, and stats"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top right → **New repository**
3. Name it: `chess-tic-tac-toe`
4. Add description: "A beautiful chess-themed tic-tac-toe game with AI opponents, sounds, and statistics"
5. Choose **Public**
6. Click **Create repository**

## Step 3: Push to GitHub

After creating the repo, you'll see commands to run. Copy and paste:

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/chess-tic-tac-toe.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Go to **Pages** (left sidebar)
4. Under "Source", select **main** branch
5. Click **Save**
6. Wait 1-2 minutes for deployment
7. Your game will be live at: `https://YOUR_USERNAME.github.io/chess-tic-tac-toe`

## Step 5: Verify Deployment

1. Visit your GitHub Pages URL
2. Test all features:
   - Play against AI (all difficulties)
   - Play Player vs Player with custom names
   - Toggle sounds
   - Check statistics
   - Try installing as PWA (if on desktop)

## 📝 Future Updates

To push new changes:

```powershell
git add .
git commit -m "Description of changes"
git push
```

Changes will auto-deploy to GitHub Pages within minutes.

## 🔗 Share Your Game

- Share the GitHub Pages URL with friends
- Share the GitHub repository link
- Add link to your portfolio

## ✨ Optional Enhancements

### Add a GitHub Actions CI/CD workflow
Create `.github/workflows/deploy.yml` to auto-deploy on push

### Create a nice preview
Add screenshots to your README showing:
- Game board
- Stats screen
- AI difficulty comparison

### Setup custom domain
GitHub Pages allows custom domains if you own one

---

**Your Chess Tic-Tac-Toe game is now live! 🎉**
