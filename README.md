# Vonome Pharmacy POS — Frontend

A production-ready Angular 17+ Single-Page Application for pharmacy point-of-sale operations, built by **Vonome Software and Systems**.

## Repository

GitHub: https://github.com/sajjadhossain67/pharmacy-frontend

## Tech Stack

| Technology   | Version | Purpose                                            |
| ------------ | ------- | -------------------------------------------------- |
| Angular      | ^17.x   | SPA framework — standalone components, lazy routes |
| TypeScript   | ^5.x    | Strict-mode typed source                           |
| Tailwind CSS | ^3.x    | Utility-first styling                              |
| RxJS         | ^7.x    | Reactive state (BehaviorSubjects, combineLatest)   |
| ngx-toastr   | ^18.x   | Toast notifications                                |

---

## Quick Start

### Prerequisites

- **Node.js** >= 18
- **Angular CLI**: `npm install -g @angular/cli`
- **Backend API** running at `http://localhost:3000/api/v1`

### Install & Run

```bash
# 1. Unzip and enter directory
unzip pharmacy-frontend.zip
cd pharmacy-frontend

# 2. Install dependencies
npm install

# 3. Start dev server
ng serve
# App available at: http://localhost:4200
```

### Production Build

```bash
ng build --configuration production
# Output: dist/pharmacy-frontend/
```

---

## Environment Configuration

Edit `src/environments/environment.ts` to point to your backend:

```ts
export const environment = {
  production: false,
  apiUrl: "http://localhost:3000/api/v1",
};
```

For production, edit `src/environments/environment.prod.ts`.

---

## Project Structure

```
src/app/
├── core/
│   ├── services/          auth.service.ts, api.service.ts
│   ├── interceptors/      auth.interceptor.ts, error.interceptor.ts
│   └── guards/            auth.guard.ts
│
├── shared/
│   ├── components/        modal, spinner, badge, empty-state
│   └── pipes/             currency-bd, stock-status
│
├── models/                TypeScript interfaces for all API shapes
│
├── features/
│   ├── pos/               POS screen + CartService + modals
│   │   ├── components/
│   │   │   ├── medicine-catalog/
│   │   │   ├── order-cart/
│   │   │   ├── customer-selector/
│   │   │   ├── payment-modal/
│   │   │   └── add-customer-modal/
│   │   └── services/      cart.service.ts, pos.service.ts
│   ├── medicines/         CRUD list + form
│   ├── customers/         CRUD list + form
│   ├── orders/            list + detail
│   └── auth/              login
│
└── layout/                topbar, sidebar
```

---

## Key Features

| Feature              | Details                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| **POS Screen**       | Two-panel layout — medicine catalog (60%) + order cart (40%)                     |
| **Medicine Catalog** | Debounced search, brand filter, stock/discount tabs, cart badge overlay          |
| **Order Cart**       | Searchable customer selector, qty steppers, per-item discount %, reactive totals |
| **Payment Modal**    | Cash / Bank Card / MFS tabs, auto Paid / Return / Due calculation                |
| **Add Customer**     | Inline modal with full Reactive Form validation — no page navigation             |
| **Global Discount**  | Flat amount or percentage applied to entire order                                |
| **Draft Orders**     | Save incomplete orders via CartService snapshot                                  |
| **Barcode Support**  | Barcode scanner input auto-resolves medicine and adds to cart                    |
| **Responsive**       | Mobile-first Tailwind breakpoints — stacks vertically on small screens           |
| **Auth**             | JWT stored in localStorage, attached by interceptor to every request             |

---

## Routing

| Path                  | Component              | Guard     |
| --------------------- | ---------------------- | --------- |
| `/login`              | LoginComponent         | None      |
| `/pos`                | PosComponent           | AuthGuard |
| `/orders`             | OrdersListComponent    | AuthGuard |
| `/orders/:id`         | OrderDetailComponent   | AuthGuard |
| `/medicines`          | MedicinesListComponent | AuthGuard |
| `/medicines/new`      | MedicineFormComponent  | AuthGuard |
| `/medicines/:id/edit` | MedicineFormComponent  | AuthGuard |
| `/customers`          | CustomersListComponent | AuthGuard |
| `/customers/new`      | CustomerFormComponent  | AuthGuard |
| `/customers/:id/edit` | CustomerFormComponent  | AuthGuard |

---

## Deployment

Both `vercel.json` and `netlify.toml` are included with the correct SPA redirect rule.

### Vercel

```bash
# Build command:  ng build --configuration production
# Output dir:     dist/pharmacy-frontend
```

### Netlify

Uses `netlify.toml` — connect your GitHub repo and deploy automatically.

---

## Angular CLI Reference

```bash
ng serve                                          # Dev server with hot-reload
ng build --configuration production              # Production build
ng generate component features/pos/components/X  # New standalone component
ng generate service features/pos/services/X      # New service
ng lint                                           # ESLint
ng test                                           # Karma + Jasmine unit tests
```

---

_Vonome Software and Systems | Block B, 2218, Rd No. 3, Shagufta Housing, Dhaka 1216 | 09606-007000_  
_© 2025 — Version 1.0_
