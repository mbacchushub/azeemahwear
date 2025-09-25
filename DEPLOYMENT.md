# Deployment Guide - Faithful Threads

This guide covers deploying your Faithful Threads e-commerce website to various platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications with zero configuration.

### Method 1: Deploy from GitHub

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Configure Environment Variables:**
   - In Vercel dashboard, go to Project Settings → Environment Variables
   - Add your environment variables from `.env.example`

### Method 2: Deploy with Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts and your site will be live!**

## 🌐 Deploy to Netlify

### Method 1: Git Integration

1. **Push to GitHub/GitLab/Bitbucket**

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `out`

3. **Configure for Static Export:**
   Add to `next.config.js`:
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     trailingSlash: true,
     images: {
       unoptimized: true
     }
   }
   ```

### Method 2: Manual Deploy

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Drag and drop the `out` folder to Netlify**

## 🐳 Deploy with Docker

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine AS deps
   RUN apk add --no-cache libc6-compat
   WORKDIR /app
   COPY package.json package-lock.json ./
   RUN npm ci --only=production

   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   FROM node:18-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV production
   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs

   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

   USER nextjs
   EXPOSE 3000
   ENV PORT 3000

   CMD ["node", "server.js"]
   ```

2. **Build and run:**
   ```bash
   docker build -t faithful-threads .
   docker run -p 3000:3000 faithful-threads
   ```

## ☁️ Deploy to AWS

### Using AWS Amplify

1. **Install Amplify CLI:**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. **Initialize and deploy:**
   ```bash
   amplify init
   amplify add hosting
   amplify publish
   ```

### Using AWS S3 + CloudFront

1. **Build for static export:**
   ```bash
   npm run build
   ```

2. **Upload `out` folder to S3 bucket**

3. **Configure CloudFront distribution**

## 🔧 Environment Variables

For production deployment, set these environment variables:

### Required for Payment Processing
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
```

### Optional for Enhanced Features
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 🎯 Pre-Deployment Checklist

### Performance
- [ ] Images optimized and compressed
- [ ] Unused dependencies removed
- [ ] Bundle size analyzed (`npm run build`)
- [ ] Core Web Vitals tested

### SEO
- [ ] Meta tags configured
- [ ] Sitemap generated
- [ ] robots.txt created
- [ ] Open Graph images set

### Security
- [ ] Environment variables secured
- [ ] API keys rotated for production
- [ ] HTTPS enabled
- [ ] Security headers configured

### Functionality
- [ ] All pages load correctly
- [ ] Shopping cart works
- [ ] Forms submit properly
- [ ] Mobile responsiveness tested
- [ ] Cross-browser compatibility checked

## 📊 Analytics Setup

### Google Analytics 4

1. **Create GA4 property**
2. **Add tracking ID to environment variables**
3. **Verify tracking in GA4 dashboard**

### Facebook Pixel

1. **Create Facebook Pixel**
2. **Add pixel ID to environment variables**
3. **Test with Facebook Pixel Helper**

## 🔍 Monitoring

### Error Tracking
- **Sentry:** For error monitoring
- **LogRocket:** For session replay
- **Hotjar:** For user behavior

### Performance
- **Vercel Analytics:** Built-in performance monitoring
- **Google PageSpeed Insights:** Core Web Vitals
- **GTmetrix:** Detailed performance analysis

## 🚨 Troubleshooting

### Common Issues

**Build Fails:**
- Check Node.js version (18+)
- Clear node_modules and reinstall
- Check for TypeScript errors

**Images Not Loading:**
- Configure `next.config.js` for your image domains
- Use Next.js Image component properly

**Styling Issues:**
- Ensure Tailwind CSS is properly configured
- Check for conflicting CSS

**API Routes Not Working:**
- Verify API routes are in correct directory structure
- Check environment variables

### Getting Help

1. **Check the console** for error messages
2. **Review Next.js documentation**
3. **Check deployment platform docs**
4. **Test locally first** with `npm run build && npm start`

## 🎉 Post-Deployment

### Domain Setup
1. **Purchase domain** from registrar
2. **Configure DNS** to point to your hosting
3. **Set up SSL certificate** (usually automatic)

### Marketing Setup
1. **Google Search Console** for SEO
2. **Social media accounts** setup
3. **Email marketing** integration
4. **Customer support** system

### Maintenance
- **Regular updates** of dependencies
- **Security patches** monitoring
- **Performance optimization** ongoing
- **Content updates** and new products

---

**🌟 Your Faithful Threads store is now live!**

*Faith Over Fear • Modest & Mighty • Blessed & Grateful*
