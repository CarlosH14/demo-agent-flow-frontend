# Demo Agent Flow — Fashion Ecommerce Frontend

Angular 17 ecommerce app for a fashion store. Built as a demo for Agentic Workflows with n8n.

## Tech Stack
- Angular 17 (standalone components)
- Angular Material
- TypeScript
- SCSS

## Features
- 🛍️ Product catalog with filtering by category
- 🔍 Product detail page
- 🛒 Shopping cart with quantity management
- 💳 Checkout flow (UI only)
- 📱 Responsive design (mobile first)

## Running locally

```bash
npm install
ng serve
```

Open `http://localhost:4200`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   ├── product-card/
│   │   ├── cart/
│   │   └── footer/
│   ├── pages/
│   │   ├── home/
│   │   ├── catalog/
│   │   ├── product-detail/
│   │   └── cart-page/
│   ├── services/
│   │   ├── product.service.ts
│   │   └── cart.service.ts
│   └── models/
│       ├── product.model.ts
│       └── cart-item.model.ts
└── assets/
```
