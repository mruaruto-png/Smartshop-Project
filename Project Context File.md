# SmartShop AI - Project Context for AI Assistants

## Tech Stack
- Frontend: React 18, Vite, React Router v6
- Backend: Node.js 20+, Express 4.x
- Database: MongoDB Atlas (cloud)
- Auth: JWT (7-day expiry), bcrypt (10 rounds)
- Styling: Custom CSS (dark theme, #E8175D primary)

## Architecture Pattern
- Frontend → API Service → Backend Routes → Controllers → MongoDB
- JWT stored in localStorage, sent via Authorization header

## Key Files & Their Purpose

### Backend Core
| File | Purpose | Key Functions |
|------|---------|---------------|
| server.js | Main entry, CORS, routes | app.listen(5000) |
| config/db.js | MongoDB connection | connectDB() |
| middleware/auth.js | JWT verification | protect() |

### Backend Models
| Model | Fields | Key Methods |
|-------|--------|-------------|
| User.js | name, email, hashedPassword, preferredPlatforms | comparePassword() |
| Alert.js | userId, productName, targetPrice, platform, enabled | toggle(), trigger() |
| Product.js | title, price, originalPrice, platform, reviews, priceHistory | addReview(), updateRating() |

### Backend Controllers
| Controller | Endpoints |
|------------|-----------|
| authController.js | signup, signin, getMe, updateDetails |
| alertController.js | getAlerts, createAlert, toggleAlert, deleteAlert |
| productController.js | getProducts, searchProducts, getProduct |

### API Routes
| Route | Methods | Protected? |
|-------|---------|-------------|
| /api/auth | POST signup, POST signin, GET me | /me requires token |
| /api/alerts | GET, POST, PUT, DELETE | All require token |
| /api/products | GET (all, search, byId) | Public |

### Frontend Components
| Component | Purpose |
|-----------|---------|
| Navbar.jsx | Navigation, logout, shows user name |
| ProductCard.jsx | Display product, discount badge |
| ProductSearch.jsx | Search API calls |
| Alerts.jsx | CRUD operations for alerts |
| PriceHistory.jsx | Chart.js graph |
| ReviewSummary.jsx | Fake review detection |

### Frontend Pages
| Page | Features |
|------|----------|
| Home.jsx | Hero, search, featured products, shop all with filters, how-it-works |
| SignIn.jsx | Signup/login toggle, JWT storage |
| Profile.jsx | View/edit profile, logout |
| ProductPage.jsx | Details, price chart, reviews |
| AlertsPage.jsx | Alert management |

### API Service (src/services/api.js)
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
// Methods: auth.signup(), auth.signin(), alerts.create(), products.getAll()
// Headers: Authorization: Bearer ${token} (if exists)