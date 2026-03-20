# 🚀 Serve Nepal Setup Checklist

Complete these steps to get your site live!

## Step 1: Verify Supabase Connection ✓
- [ ] Supabase integration is connected in v0 settings
- [ ] Environment variables are set (check Settings > Vars)
- [ ] You can see `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`

## Step 2: Initialize the Database ✓
Run one of these in your browser:
- [ ] Visit: `http://localhost:3000/api/seed` 
- [ ] Or call: `curl -X POST http://localhost:3000/api/seed`
- [ ] You should see: `{"success": true, "count": 4}`

This creates:
- ✓ `products` table
- ✓ `admin_settings` table  
- ✓ 4 sample laptop products

## Step 3: Set Your Admin Password ✓
1. [ ] Navigate to `http://localhost:3000/admin`
2. [ ] You'll see the password setup screen
3. [ ] Enter your admin password (minimum 4 characters)
4. [ ] Click "Set Password"
5. [ ] Success! You're now logged in

## Step 4: Customize Your Site ✓
Make it yours:
- [ ] Update brand name in `components/header.tsx`
- [ ] Update site title in `app/layout.tsx`
- [ ] Modify colors in `app/globals.css`
- [ ] Update footer text in `components/footer.tsx`

## Step 5: Manage Products ✓
In the admin dashboard (`/admin`):
- [ ] Delete sample products if you want
- [ ] Add your own laptop products
- [ ] Fill in: Name, Price, Description (optional), Specs (optional)
- [ ] Toggle "Featured" for homepage showcase
- [ ] Products appear on home page immediately

## Step 6: Verify Everything Works ✓
Test your site:
- [ ] Home page loads properly (`/`)
- [ ] Products display correctly
- [ ] Admin login works (`/admin`)
- [ ] Can add a test product
- [ ] Can delete a test product
- [ ] Admin password is required to access admin panel

## Step 7: Deploy to Production ✓
When ready to go live:
- [ ] Push code to GitHub
- [ ] Connect repository to Vercel
- [ ] Vercel automatically detects Next.js
- [ ] Set environment variables in Vercel project settings
- [ ] Trigger deployment
- [ ] Your site is live!

## 📁 Key Files Reference

| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page with products |
| `app/admin/page.tsx` | Admin dashboard |
| `components/product-grid.tsx` | Products display |
| `components/add-product-form.tsx` | Add products form |
| `app/api/seed/route.ts` | Initialize database |
| `app/api/admin/*/route.ts` | Admin authentication |
| `app/globals.css` | Styling & colors |

## 🔑 Important Endpoints

| Endpoint | Purpose |
|----------|---------|
| `/` | Home page |
| `/admin` | Admin dashboard |
| `/api/seed` | Initialize database (POST) |
| `/api/admin/check-password` | Check if password set (GET) |
| `/api/admin/setup-password` | Set password (POST) |
| `/api/admin/verify-password` | Verify login (POST) |

## 🎯 Quick Reference

### First Time Opening `/admin`:
1. You'll see "Set your admin password" screen
2. Enter any password you want (4+ chars)
3. Click "Set Password"
4. Dashboard appears!

### After Setting Password:
1. Visit `/admin` anytime
2. Enter your password
3. Manage products

### Forgot Admin Password?:
1. Go to Supabase console
2. Find `admin_settings` table
3. Delete the row with `setting_key` = 'admin_password'
4. Visit `/admin` again to set new password

## 📋 Database Structure

**Products Table:**
- id (unique identifier)
- name (required)
- description (optional)
- price (required)
- image_url (optional)
- specs (optional - JSON with processor, ram, storage, display)
- featured (show on homepage)
- created_at, updated_at (timestamps)

**Admin Settings Table:**
- id (unique identifier)
- setting_key (e.g., "admin_password")
- setting_value (e.g., hashed password)
- created_at, updated_at (timestamps)

## ✨ Features Included

- ✅ Modern dark theme design
- ✅ Responsive mobile layout
- ✅ Product showcase grid
- ✅ Admin dashboard
- ✅ Password-protected admin area
- ✅ Add/remove products
- ✅ Featured product toggle
- ✅ Product specifications
- ✅ Image support
- ✅ Fast Supabase database
- ✅ Beautiful UI with shadcn/ui
- ✅ Tailwind CSS styling

## 🐛 Troubleshooting

**Q: Products not showing?**
A: Visit `/api/seed` to load sample products

**Q: Admin login not working?**
A: Visit `/api/admin/check-password` to verify it's set

**Q: Can't access admin?**
A: Make sure you're using the correct password you set

**Q: Database errors?**
A: Check Supabase connection and environment variables

**Q: Images not loading?**
A: Verify image URLs are correct and publicly accessible

## 🎉 You're All Set!

Once you've completed this checklist:
- Your site is ready to showcase products
- Admin dashboard is secure
- You can add/remove products anytime
- Everything is mobile-friendly
- You're ready to deploy!

**Next:** Read QUICKSTART.md for detailed usage instructions!

---

Good luck! Your Serve Nepal site is ready to go! 🚀
