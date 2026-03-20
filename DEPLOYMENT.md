# Deployment Guide for Serve Nepal

Complete guide to deploy your Serve Nepal e-commerce site to production.

## Prerequisites

Before deploying, ensure you have:
- [ ] Supabase project created and connected
- [ ] Environment variables configured locally
- [ ] All products added to the database
- [ ] Admin password set
- [ ] Site tested locally with `npm run dev`

## Option 1: Deploy to Vercel (Recommended)

Vercel is the optimal choice for Next.js applications.

### Step 1: Prepare Your GitHub Repository

```bash
# If not already in git:
git init
git add .
git commit -m "Initial commit: Serve Nepal e-commerce site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Serve Nepal.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### Step 3: Configure Environment Variables

In Vercel dashboard, go to Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Get these values from Supabase:
1. Go to Supabase dashboard
2. Settings → API
3. Copy URL and keys

### Step 4: Deploy

1. Click "Deploy"
2. Vercel builds and deploys automatically
3. You'll get a live URL like `Serve Nepal-xyz.vercel.app`
4. Your site is live!

### Step 5: Verify Deployment

After deployment:
- [ ] Visit your Vercel URL in browser
- [ ] Check that home page loads
- [ ] Verify products display
- [ ] Test admin login at `/admin`
- [ ] Try adding/removing a product

## Option 2: Deploy to Other Platforms

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy
```

### Deploy to Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### Deploy to Self-Hosted Server

```bash
# Build production bundle
npm run build

# Start server
npm run start
```

Server should have Node.js 18+ and listen on port 3000.

## Post-Deployment Setup

### 1. Initialize Database on Production

Once deployed, visit your live site:
```
https://your-domain.com/api/seed
```

This initializes the database with sample products.

### 2. Set Admin Password

1. Visit `https://your-domain.com/admin`
2. You'll see password setup screen
3. Enter your production admin password
4. Click "Set Password"

### 3. Customize Your Site

Edit these files and redeploy:

**Brand Name:**
- `components/header.tsx`
- `components/footer.tsx`
- `app/layout.tsx`

**Colors:**
- `app/globals.css` (design tokens)

**Product Images:**
- Replace sample images or use external URLs
- Update image URLs in product form

## Custom Domain Setup

### Add Custom Domain (Vercel)

1. In Vercel project → Settings → Domains
2. Add your custom domain (e.g., `Serve Nepal.com`)
3. Follow DNS instructions
4. Wait for SSL certificate (usually instant)

### DNS Configuration

If using external domain registrar:

1. Get nameservers from Vercel
2. Update nameservers at your registrar
3. Wait 24 hours for propagation
4. Check domain is working

## Environment Configuration

### Development Environment
```
NEXT_PUBLIC_SUPABASE_URL=dev_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=dev_key
SUPABASE_SERVICE_ROLE_KEY=dev_service_key
```

### Production Environment
```
NEXT_PUBLIC_SUPABASE_URL=prod_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=prod_key
SUPABASE_SERVICE_ROLE_KEY=prod_service_key
```

### Get API Keys from Supabase

1. Go to Supabase Project
2. Settings → API
3. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Anon Key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Service Role Key → `SUPABASE_SERVICE_ROLE_KEY`

## Monitoring & Maintenance

### Monitor Deployment

1. **Vercel Analytics**
   - Vercel Dashboard → Analytics
   - View page load times
   - Monitor edge requests

2. **Database Monitoring**
   - Supabase Dashboard → Database
   - Check query performance
   - Monitor storage usage

3. **Error Tracking**
   - Check Vercel Logs
   - Review browser console errors
   - Monitor API response times

### Regular Maintenance

**Weekly:**
- [ ] Verify site is accessible
- [ ] Check admin dashboard works
- [ ] Add/test new products

**Monthly:**
- [ ] Review database usage
- [ ] Check for new product uploads
- [ ] Verify customer experience
- [ ] Backup admin password location

**Quarterly:**
- [ ] Update dependencies
- [ ] Review security settings
- [ ] Optimize database queries
- [ ] Check SEO metrics

## Troubleshooting Deployment

### Build Failures

**Error: `Cannot find module`**
- Clear `.next` folder
- Reinstall dependencies: `npm install`
- Check imports are correct

**Error: `ENOSPC: no space`**
- Increase storage or clear cache
- Try deploying from fresh clone

### Runtime Errors

**Error: `Database connection failed`**
- Verify environment variables
- Check Supabase URL and keys
- Ensure database is accessible
- Check network connectivity

**Error: `Admin login not working`**
- Visit `/api/admin/check-password`
- Set password if not exists
- Check Supabase admin_settings table

**Error: `Products not showing`**
- Call `/api/seed` POST request
- Check products table in Supabase
- Verify RLS policies enabled

### Performance Issues

**Slow page loads:**
- Optimize images (compress before uploading)
- Enable Vercel Edge Caching
- Check Supabase database indexes

**Admin dashboard slow:**
- Limit product query results
- Add pagination for many products
- Check database query performance

## SSL/HTTPS

Vercel automatically provides free SSL certificates:
- All Vercel domains get auto SSL
- Custom domains get SSL via Let's Encrypt
- HTTPS enforced automatically
- No action needed from you

## Backups

### Database Backups

Supabase provides automatic daily backups:
1. Go to Supabase Dashboard
2. Settings → Backups
3. View backup history
4. Download if needed

### Manual Backup

Export data from Supabase:
```bash
# Using supabase CLI
supabase db pull  # Pulls schema and migrations
```

## Scaling

### When to Scale

- **High Traffic**: Upgrade Vercel plan
- **Large Database**: Upgrade Supabase plan
- **Many Products**: Add pagination
- **Slow Queries**: Optimize database indexes

### Vercel Scaling

1. In Vercel dashboard → Settings → Usage
2. Upgrade plan for more resources
3. Enable Edge Caching for static content
4. Use CDN for image optimization

### Supabase Scaling

1. Go to Supabase Settings
2. Organization → Billing
3. Upgrade plan for:
   - More database storage
   - Higher API limits
   - More concurrent connections

## Security Checklist

Before going live:
- [ ] Set strong admin password (16+ chars, mixed case)
- [ ] Verify RLS policies are enabled
- [ ] Check environment variables are secret
- [ ] Ensure HTTPS is enabled (automatic on Vercel)
- [ ] Disable public database access
- [ ] Set up admin IP whitelist if needed
- [ ] Enable Supabase audit logs
- [ ] Backup database credentials

## SSL Certificate

Vercel handles SSL automatically:
- All `.vercel.app` domains: instant SSL
- Custom domains: SSL provisioned within minutes
- Automatic renewal (never expires)
- A+ rating on SSL tests
- No additional cost

## CDN & Caching

Vercel provides built-in CDN:
- Images cached globally
- Static assets optimized
- Automatic compression (gzip/brotli)
- HTTP/2 support
- ISR (Incremental Static Regeneration)

## Analytics Setup (Optional)

### Add Google Analytics

1. Create Google Analytics property
2. Get tracking ID (G-XXXXXXXXXX)
3. In Vercel: Settings → Analytics
4. Enable Web Analytics
5. Add GA tracking code to layout.tsx

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({children}) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  )
}
```

## Monitoring Errors

### Sentry Error Tracking (Optional)

1. Create Sentry account
2. Create Next.js project
3. Install Sentry package: `npm install @sentry/nextjs`
4. Follow setup wizard
5. Automatic error reporting enabled

## Continuous Deployment

Vercel enables auto-deployment:
1. Every push to main branch triggers deploy
2. Automatic build and test
3. Live in minutes
4. Instant rollback if needed

### Git Workflow

```bash
# Feature development
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "Add feature"
git push origin feature/new-feature

# Create pull request → merge to main
# Vercel auto-deploys when merged
```

## Monitoring Dashboard

### Vercel Dashboard

Check regularly:
- Deployments → Build status
- Functions → API usage
- Monitoring → Error rates
- Analytics → Page performance

### Supabase Dashboard

Check regularly:
- Home → Project health
- Database → Query performance
- Storage → Usage stats
- Logs → Error messages

## Post-Launch Checklist

- [ ] Site loads quickly
- [ ] Products display correctly
- [ ] Admin login works
- [ ] Can add/remove products
- [ ] Images load properly
- [ ] Mobile layout works
- [ ] No console errors
- [ ] Analytics tracking works
- [ ] SSL certificate valid
- [ ] Domain resolves correctly
- [ ] Email notifications setup (optional)
- [ ] Backup procedures verified

## Contact Support

### Vercel Support
- https://vercel.com/help
- Chat available for Pro plans
- Email support

### Supabase Support
- https://supabase.com/docs
- Discord community
- Support tickets

## Next Steps

After successful deployment:

1. **Celebrate!** Your site is live!
2. **Monitor** for the first 24 hours
3. **Add products** specific to your business
4. **Setup analytics** to track visitors
5. **Optimize** images and performance
6. **Plan features** like checkout, reviews, etc.

---

**Your Serve Nepal is now live!** Visit your domain and start selling laptops! 🎉
