---
name: working_features
description: Completed backend API endpoints, database collections, security features, and frontend pages
type: project
---

## Working Features (Backend 40% Complete)

### API Endpoints (15 total)

**Authentication** (`/api/auth`)
- POST /signup - Creates user, hashes password, returns JWT
- POST /signin - Verifies credentials, returns JWT
- GET /me - Returns current user (requires token)
- PUT /updatedetails - Updates user profile (requires token)

**Alerts** (`/api/alerts`) - All require JWT
- GET / - Get all alerts for logged-in user
- POST / - Create new alert (productName, targetPrice, platform)
- GET /:id - Get single alert
- PUT /:id - Update alert
- PUT /:id/toggle - Enable/disable alert
- DELETE /:id - Delete alert
- DELETE / - Delete all user alerts

**Products** (`/api/products`) - Public
- GET / - Get all products (supports ?platform=Daraz&sort=price-low)
- GET /search?q=iphone - Search products
- GET /:id - Get single product by _id

### Database Collections
- **users** - name, email, hashed password, preferences
- **alerts** - userId, productName, targetPrice, platform, enabled
- **products** - 24 products with titles, prices, ratings, reviews, priceHistory

### Security Features
- Passwords hashed with bcrypt (10 rounds)
- JWT tokens expire after 7 days
- Protected routes middleware checks token
- Users can only access their own alerts (userId check)
- CORS configured for http://localhost:5173

### Frontend Pages
- Home - Hero search, featured products (6), shop all with filters, how-it-works section
- SignIn - Login and signup in same component
- Profile - View/edit profile, logout
- Alerts - Create, view, toggle, delete alerts
- ProductPage - Product details, price history chart, review summary

### API Service (src/services/api.js)
- Base URL: http://localhost:5000/api
- Automatic JWT token attachment from localStorage
- Error handling for HTTP responses
- Methods: auth, alerts, products
