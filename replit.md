# Kaur Kollection - Elegant Couture E-Commerce Platform

## Overview

Kaur Kollection is a full-stack e-commerce website for an elegant couture business in Sydney, featuring a deep royal red and gold aesthetic. The store offers a curated selection of clothing, accessories, home decor, and more. The platform features a luxurious public storefront for customers and a simple admin dashboard for the store owner (50+ years old), designed to be easy to operate without requiring technical knowledge of Stripe or database systems.

The application is built as a monorepo with React frontend and Express backend, using PostgreSQL (via Neon) for data storage and Stripe for payment processing. All day-to-day operations can be managed through the admin panel without accessing external services.

**Brand Identity:** Green & Gold color palette, Cormorant Garamond serif font for headings, Montserrat sans-serif for body text. Couture/luxury positioning with elegant, refined styling throughout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript (Vite build tool)
- Wouter for client-side routing
- TanStack Query for server state management
- Shadcn/ui component library (New York style) with Radix UI primitives
- Tailwind CSS for styling (with custom theme for warm, elegant palette)
- Framer Motion for animations

**Key Design Patterns:**
- Context-based state management for cart and authentication
- Product context provider for centralized product data management
- Custom hooks for reusable logic (mobile detection, toast notifications)
- Component composition using Radix UI slot pattern

**Directory Structure:**
- `client/src/pages/`: Route-based page components (home, product, cart, admin pages)
- `client/src/components/`: Reusable UI components and layout
- `client/src/lib/`: Utility functions, contexts, and data management
- `client/src/hooks/`: Custom React hooks

**State Management Strategy:**
- Cart state persisted to localStorage with React Context
- Authentication state managed through AuthContext with localStorage
- Product data cached and managed through ProductContext
- Server state synchronized via TanStack Query

### Backend Architecture

**Technology Stack:**
- Node.js with Express
- TypeScript with ES modules
- Drizzle ORM for database operations
- Session-based authentication (simple password-based)
- Stripe SDK for payment processing

**API Design:**
- RESTful endpoints for CRUD operations on products, categories, and orders
- Stripe Checkout integration for payment processing
- Webhook handlers for Stripe events using stripe-replit-sync
- Storage abstraction layer (IStorage interface) for database operations

**Key Architectural Decisions:**
- **Monolithic structure**: Single codebase contains both frontend and backend for simplified deployment on Replit
- **Shared schema**: Common TypeScript types defined in `shared/schema.ts` used by both client and server
- **Database abstraction**: DatabaseStorage class implements IStorage interface, allowing potential future storage backend swaps
- **Stripe integration**: Uses Replit Connectors for credential management, automatic environment detection (dev/production)

### Database Schema

**Tables:**
1. **users**: Admin authentication (id, username, password)
2. **products**: Product catalog (id, title, price, category, description, image, isFeatured, isNew, sizes, colors, createdAt)
3. **categories**: Hierarchical category structure (id, name, slug, parentId, sortOrder)
4. **orders**: Order records (id, customer info, shipping address, items as JSONB, totals, status, stripe payment intent ID, createdAt)

**Design Rationale:**
- UUID primary keys for products and orders for better scalability
- JSONB columns for flexible data structures (shipping address, order items)
- Array columns for product variants (sizes, colors)
- Parent-child relationship for categories enabling nested navigation
- Stripe payment intent ID stored for reconciliation

### Authentication & Authorization

**Approach:**
- Simple password-based authentication for admin access
- Default password stored in localStorage (can be changed via admin settings)
- No session backend - uses localStorage flag for authentication state
- Protected routes using ProtectedRoute wrapper component

**Rationale:**
- Designed for single admin user (store owner)
- Simplified to avoid complexity for 50+ year old user
- No need for complex role-based access control
- Security through obscurity acceptable for internal admin panel

### Payment Processing

**Stripe Checkout Integration:**
- Dynamic pricing pulled from application database (not Stripe)
- One-time payment sessions created on-demand
- Redirects to Stripe-hosted checkout page
- Success/cancel URLs for post-payment flow

**Stripe Webhook Handling:**
- Uses stripe-replit-sync library for automatic webhook management
- Webhook automatically created and managed via Replit Connectors
- Raw body preservation for signature verification
- Background data synchronization with Stripe

**Design Choice:**
- Stripe Checkout chosen over Payment Intents for simplicity
- No custom payment UI - leverages Stripe's hosted page
- Owner never needs to access Stripe dashboard directly

## External Dependencies

### Third-Party Services

**Neon Database (PostgreSQL):**
- Serverless PostgreSQL database
- Connection via @neondatabase/serverless with WebSocket support
- Environment variable: DATABASE_URL

**Stripe:**
- Payment processing via Stripe Checkout
- Webhook event handling via stripe-replit-sync
- Credential management through Replit Connectors
- Environment-aware (development/production) configuration

**Replit Platform:**
- Hosting environment with automatic deployments
- Connector system for secure credential management
- Development tooling (cartographer, dev banner)
- Domain management for webhooks

### NPM Dependencies

**Core Framework:**
- express: Web server
- react: UI library
- drizzle-orm: Type-safe ORM
- stripe: Payment processing SDK

**UI Components:**
- @radix-ui/*: Accessible UI primitives (18+ packages)
- framer-motion: Animation library
- lucide-react: Icon system
- tailwindcss: Utility-first CSS

**State & Data:**
- @tanstack/react-query: Server state management
- wouter: Lightweight routing
- react-hook-form: Form management
- zod: Schema validation

**Development:**
- vite: Build tool and dev server
- typescript: Type system
- drizzle-kit: Database migrations

### Build & Deployment

**Build Process:**
- Client built with Vite to `dist/public`
- Server bundled with esbuild to `dist/index.cjs`
- Selective bundling of dependencies (allowlist strategy) to reduce cold start times
- Production mode serves static files from Express

**Development Workflow:**
- Separate dev servers for client (port 5000) and server
- Vite HMR for instant client updates
- Replit-specific plugins for enhanced DX (error overlay, cartographer)
- Database schema push via drizzle-kit

## Recent Updates

### PWA Support (Admin Panel)
- Manifest.json configured for installable app
- Service worker for offline capability
- App can be installed on mobile devices for easy order management

### Invoice Generation
- Printable invoices available from Orders page
- Click "Invoice" button on any order to print
- Professional invoice layout with store details

### Pending Features

**Email Notifications (To be added later):**
- Recipient: trendzfashion14@gmail.com
- Trigger: When new orders are placed
- Integration: Resend (user to provide API key when ready)
- Implementation: Add RESEND_API_KEY secret, then implement in /api/orders/from-checkout route