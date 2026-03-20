# Serve Nepal - Quick Start Guide

Get your laptop e-commerce site up and running in minutes!

## 🚀 First Time Setup

### 1. Initialize the Database
Once you've deployed or started the dev server, visit:
```
http://localhost:3000/api/seed
```
This will create the database tables and add 4 sample laptops automatically.

### 2. Set Your Admin Password
1. Go to `http://localhost:3000/admin`
2. You'll see the password setup screen
3. Enter your desired admin password (minimum 4 characters)
4. Click "Set Password"
5. You're now logged in to the admin dashboard!

## 📋 Your Admin Dashboard

Once logged in to `/admin`, you can:

### ✅ Add Products
- Click **"+ Add Product"** button
- Fill in these REQUIRED fields:
  - **Product Name**: e.g., "ProBook X1"
  - **Price**: e.g., "1299.99"
  
- Optional fields for better product presentation:
  - **Description**: Brief product description
  - **Image URL**: Link to product image
  - **Processor**: e.g., "Intel Core i7"
  - **RAM**: e.g., "16GB"
  - **Storage**: e.g., "512GB SSD"
  - **Display**: e.g., '14" 4K'
  - **Featured**: Toggle to show on homepage

- Click "Add Product" to save

### ❌ Remove Products
- Find the product in the table
- Click the **"Delete"** button
- Confirm the deletion

### 👁️ View Products
- See all your products in the table
- Check which ones are featured (highlighted with a badge)
- All products appear on the homepage automatically

## 🌐 Public Website

### Home Page (`/`)
- **Hero Section**: Your brand's main message
- **Products Section**: All products displayed in a beautiful grid
- **Featured Products**: Stand out with the featured toggle
- **Responsive Design**: Works great on mobile, tablet, and desktop

### Product Cards
Each product shows:
- Product image
- Name and description
- Price
- Key specifications (first 2 specs)
- Featured badge if applicable

## 🔐 Admin Security

Your admin password is:
- **Hashed** before storage (SHA-256)
- **Required** to access admin panel
- **Unique** - set it once on first login
- **Changeable** - delete the password from database and set a new one

## 📝 Sample Products (Pre-loaded)

When you seed the database, you get 4 sample laptops:

1. **ProBook X1** - $1,299.99
   - Professional ultra-thin laptop
   - Intel Core i7, 16GB RAM, 512GB SSD, 14" 4K display
   - Featured product

2. **GameForce 15** - $1,899.99
   - High-performance gaming laptop
   - AMD Ryzen 9, 32GB RAM, 1TB SSD, 15.6" 165Hz display
   - Featured product

3. **AirLight Pro** - $999.99
   - Featherweight ultrabook
   - Intel Core i5, 8GB RAM, 256GB SSD, 13.3" FHD display
   - Regular product

4. **StudioBook Creator** - $2,499.99
   - Professional workstation
   - Intel Core i9, 64GB RAM, 2TB SSD, 16" OLED display
   - Featured product

You can delete these and add your own products!

## 🛠️ Common Tasks

### Change Your Admin Password
1. Delete the "admin_password" record from the `admin_settings` table in Supabase
2. Log out of the admin panel
3. Visit `/admin` and set a new password

### Update Product Images
- Use external URLs (CDN, cloud storage)
- Or use local paths like `/images/laptop-1.jpg`
- Make sure images are accessible from your domain

### Customize the Branding
Edit these files:
- **Site name**: `components/header.tsx` and `components/footer.tsx`
- **Colors**: `app/globals.css` - look for `--primary`, `--secondary`, `--accent`
- **Metadata**: `app/layout.tsx` - update title and description

### Add More Products
- Click "+ Add Product" in admin
- Fill in the details
- Click "Add Product"
- It appears on the homepage immediately!

## 📊 Database

### Products Table
Stores all your laptop products with:
- Name, description, price
- Image URL for product photos
- Specs as JSON (processor, RAM, storage, display)
- Featured flag for homepage prominence

### Admin Settings Table
Stores your:
- Admin password (hashed for security)
- Other app settings

## 🎨 Design Features

- **Dark Theme**: Premium dark mode design
- **Gradient Hero**: Eye-catching landing section
- **Product Grid**: Responsive card layout
- **Hover Effects**: Interactive elements
- **Mobile Optimized**: Great on all devices
- **Accessibility**: Semantic HTML and ARIA labels

## 🔗 Useful Links

- **Home Page**: `/`
- **Admin Panel**: `/admin`
- **API Seed**: `/api/seed` (POST)
- **API Check Password**: `/api/admin/check-password` (GET)
- **API Verify Password**: `/api/admin/verify-password` (POST)

## ⚡ Performance Tips

1. **Product Images**: Use optimized image URLs (keep file size small)
2. **Product Count**: Works great with 10-1000+ products
3. **Database**: Supabase provides instant response times
4. **Deployment**: Vercel keeps your site fast globally

## 🆘 Troubleshooting

### Products not showing on homepage?
- Visit `/api/seed` to ensure products are in database
- Check browser console for errors (F12)
- Try refreshing the page

### Can't log into admin?
- Make sure you set a password first (you see setup screen)
- Passwords are case-sensitive
- Try clearing browser cookies/localStorage

### Images not loading?
- Verify the image URL is correct
- Check if external URLs are publicly accessible
- For local images, use paths like `/images/filename.jpg`

### Database errors?
- Check Supabase connection in project settings
- Verify environment variables are set
- Make sure database tables exist (visit `/api/seed`)

## 🚀 Next Steps

1. ✅ Visit `/api/seed` to initialize database
2. ✅ Go to `/admin` and set your password
3. ✅ Add your own laptop products
4. ✅ Delete sample products if desired
5. ✅ Customize the branding
6. ✅ Deploy to production!

## 📞 Support

For detailed information, check out the full README.md file which includes:
- Complete technology stack details
- Database schema documentation
- Deployment instructions
- Feature explanations
- Project structure overview

---

**Happy selling! Your laptop e-commerce site is ready to go!** 🎉
