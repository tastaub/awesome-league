# 🚀 Awesome League - Deployment Guide

## Quick Deploy with Vercel (Recommended - 100% Free)

### Prerequisites
- GitHub account
- Your code pushed to a GitHub repository

### Step-by-Step Deployment

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/awesome-league.git
   git push -u origin main
   ```

2. **Deploy with Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account
   - Click "New Project"
   - Import your `awesome-league` repository
   - Configure build settings (Vercel auto-detects Vite):
     - Framework: **Vite**
     - Build Command: `yarn build`
     - Output Directory: `dist`

3. **Add Environment Variable**:
   - In Vercel dashboard → Project Settings → Environment Variables
   - Add: `VITE_TRADE_PASSWORD` = `420extreme69`
   - Deploy!

4. **Your app is live!** 🎉
   - Vercel provides a free `.vercel.app` domain
   - Custom domains available for free

## Alternative Free Options

### Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your `dist` folder after running `yarn build`
3. Or connect GitHub repo for auto-deploys
4. Add environment variables in Site Settings

### GitHub Pages
1. Build locally: `yarn build`
2. Deploy `dist` folder to `gh-pages` branch
3. Enable GitHub Pages in repo settings

### Surge.sh (Command Line)
```bash
npm install -g surge
yarn build
cd dist
surge
```

## Important Notes

- ✅ **Environment Variable**: Make sure `VITE_TRADE_PASSWORD` is set in your hosting platform
- ✅ **Build Command**: `yarn build` or `npm run build`
- ✅ **Output Directory**: `dist`
- ✅ **Node Version**: 18+ recommended

## Custom Domain (Free)
Most platforms support free custom domains:
- Buy domain from any registrar
- Point DNS to your hosting platform
- Add domain in platform settings

---

**🎯 Recommended**: Use **Vercel** for the easiest deployment experience with automatic GitHub integration!