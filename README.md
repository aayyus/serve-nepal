# Serve Nepal - Premium Laptop Brand Website

A full-stack e-commerce website for a laptop brand with a public storefront and secure admin dashboard for managing products.

## Features

### Public Site
- **Landing Page**: Eye-catching hero section with brand messaging
- **Product Showcase**: Grid view of all available laptops with specs and pricing
- **Featured Products**: Highlighted premium products
- **Responsive Design**: Mobile-friendly interface

### Admin Dashboard
- **Password Protected**: Secure login with customizable admin password
- **Product Management**: Add and remove products easily
- **Product Details**: Complete specs including processor, RAM, storage, and display
- **Featured Toggle**: Mark products as featured for homepage prominence
- **Product Listing**: View all products in a clean table format

## Setup Instructions

### 1. Initial Database Setup

The database tables will be created automatically. To seed sample products, call the seed endpoint:

```bash
# In your browser or using curl:
curl -X POST https://your-domain.com/api/seed
```

This will add 4 sample laptops:
- ProBook X1 (Professional)
- GameForce 15 (Gaming)
- AirLight Pro (Portable)
- StudioBook Creator (Workstation)

### 2. Admin Panel Setup

1. Navigate to `/admin`
2. On first visit, you'll see the password setup screen
3. Enter your desired admin password (minimum 4 characters)
4. Click "Set Password"
5. Your password is now saved securely

### 3. Using the Admin Dashboard

Once logged in, you can:

#### Add Products
1. Click "+ Add Product"
2. Fill in required fields:
   - Product Name
   - Price
3. Optional fields:
   - Description
   - Image URL
   - Specifications (Processor, RAM, Storage, Display)
   - Featured toggle
4. Click "Add Product"

#### Remove Products
1. Find the product in the Products table
2. Click the "Delete" button
3. Confirm the deletion

#### Update Product Images
Use image URLs to display product photos. The system supports:
- External URLs (e.g., from your CDN or cloud storage)
- Local paths (e.g., `/images/laptop-1.jpg`)

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Database**: Supabase PostgreSQL
- **Authentication**: Password-based admin authentication
- **API**: Next.js API Routes

## Environment Variables

The following environment variables are automatically configured by Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## Project Structure

```
app/
  ├── page.tsx                 # Home page with landing + products
  ├── admin/
  │   └── page.tsx            # Admin dashboard
  └── api/
      ├── admin/
      │   ├── check-password/  # Check if password is set
      │   ├── setup-password/  # Set initial password
      │   └── verify-password/ # Verify login password
      ├── seed/               # Seed sample products
      └── setup/              # Initialize database

components/
  ├── header.tsx              # Site header with nav
  ├── hero.tsx                # Landing page hero
  ├── product-grid.tsx        # Product display grid
  ├── product-card.tsx        # Individual product card
  ├── footer.tsx              # Site footer
  ├── admin-auth.tsx          # Admin login/setup
  ├── admin-dashboard.tsx     # Admin panel main
  ├── admin-product-table.tsx # Products management table
  └── add-product-form.tsx    # Add product form

lib/
  └── supabase/
      ├── client.ts           # Browser Supabase client
      └── server.ts           # Server Supabase client

public/images/
  ├── laptop-1.jpg           # Sample product images
  ├── laptop-2.jpg
  ├── laptop-3.jpg
  └── laptop-4.jpg
```

## Database Schema

### products table
- `id` (UUID, Primary Key)
- `name` (Text, Required)
- `description` (Text)
- `price` (Decimal)
- `image_url` (Text)
- `specs` (JSONB) - Stores processor, ram, storage, display
- `featured` (Boolean)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

### admin_settings table
- `id` (UUID, Primary Key)
- `setting_key` (Text, Unique)
- `setting_value` (Text)
- `created_at` (Timestamp)
- `updated_at` (Timestamp)

## Security Features

- **Password Hashing**: Passwords are hashed with SHA-256 before storage
- **Row Level Security**: RLS policies configured on database tables
- **Secure Session**: Authentication stored in browser localStorage
- **Input Validation**: All form inputs are validated

## Customization

### Change Brand Name
Update "Serve Nepal" references in:
- `components/header.tsx`
- `components/footer.tsx`
- `app/layout.tsx` (metadata)

### Change Colors
Edit the design tokens in `app/globals.css`:
- Primary color: `--primary`
- Secondary color: `--secondary`
- Accent color: `--accent`

### Add More Features
- Product filtering by specs
- Search functionality
- Shopping cart integration
- Payment processing
- User reviews and ratings

## Troubleshooting

### Products not showing
1. Make sure database tables are created
2. Call `/api/seed` to add sample products
3. Check browser console for errors

### Admin password not working
1. Visit `/api/admin/check-password` to see if password exists
2. Clear browser localStorage and try again
3. If needed, you can delete the admin_settings record in Supabase

### Images not loading
1. Verify image URLs are accessible
2. Check CORS settings if using external URLs
3. Use relative paths for local images (e.g., `/images/laptop-1.jpg`)

## Deployment

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel automatically detects Next.js
3. Configure environment variables in project settings
4. Deploy with `git push`

### Deploy Anywhere
- Built with Next.js - works on any Node.js hosting
- Set environment variables on your hosting platform
- Run `npm run build && npm run start`

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the database schema
3. Check browser console and Vercel logs
4. Verify Supabase connection and API keys

---

Built with Next.js 15, React, and Supabase
