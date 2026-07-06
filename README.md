# CodeAlpha_EcommerceStore

A full-stack e-commerce web application built for the **CodeAlpha Full Stack Development Internship — Task 1**.

## 🛒 Features

- **User Registration & Login** — JWT-based authentication
- **Product Listings** — Browse 12+ products with category filters, search, and sort
- **Product Detail Page** — Full product info with quantity selector
- **Shopping Cart** — Add, update quantity, remove items with live totals
- **Order Processing** — Checkout with shipping address, atomic DB transactions
- **Order History** — View all past orders

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, Vanilla CSS, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | SQLite (via `better-sqlite3`) |
| Auth | JWT + bcryptjs |

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Seed the database with products
```bash
npm run seed
```

### 3. Start the server
```bash
npm start
```

Open **http://localhost:3001** in your browser.

## 📁 Project Structure

```
CodeAlpha_EcommerceStore/
├── backend/
│   ├── server.js          # Express app entry point
│   ├── db.js              # SQLite schema & connection
│   ├── seed.js            # Product seed data
│   ├── middleware/
│   │   └── auth.js        # JWT middleware
│   └── routes/
│       ├── auth.js        # Register/Login
│       ├── products.js    # Product CRUD
│       ├── cart.js        # Cart management
│       └── orders.js      # Order processing
├── frontend/
│   ├── index.html         # Product listings
│   ├── product.html       # Product detail
│   ├── cart.html          # Shopping cart
│   ├── checkout.html      # Checkout
│   ├── orders.html        # Order history
│   ├── login.html         # Login
│   ├── register.html      # Register
│   ├── css/style.css      # Design system
│   └── js/
│       ├── api.js         # API client
│       └── utils.js       # Auth + toast + navbar
├── data/                  # SQLite DB file (auto-created)
├── .env
└── package.json
```

## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | ❌ | Register new user |
| POST | /api/auth/login | ❌ | Login |
| GET | /api/products | ❌ | List products |
| GET | /api/products/:id | ❌ | Product detail |
| GET | /api/cart | ✅ | Get cart |
| POST | /api/cart | ✅ | Add to cart |
| PUT | /api/cart/:id | ✅ | Update quantity |
| DELETE | /api/cart/:id | ✅ | Remove item |
| POST | /api/orders | ✅ | Place order |
| GET | /api/orders | ✅ | Order history |
