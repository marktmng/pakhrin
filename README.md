# Pakhreen

<p align="center">
  <img src="public/logo.png" alt="Pakhreen Logo" width="180" />
</p>

<p align="center">
  <strong>Precision Software & Digital Solutions</strong><br/>
  Building modern software, cloud solutions, and digital experiences for businesses.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?logo=prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/Stripe-635BFF?logo=stripe&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudflare-R2-F38020?logo=cloudflare&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?logo=vercel" />
</p>

---

## About

**Pakhreen** is a modern software agency platform designed to help businesses establish a powerful digital presence.

The platform showcases our services, publishes technical articles through an integrated blogging system, manages career opportunities, streamlines client inquiries, and provides a secure administrative dashboard for content and business management.

Built with scalability, performance, and user experience in mind, Pakhreen combines modern web technologies with clean architecture to deliver a fast, responsive, and maintainable application.

---

## Features

### 🌐 Public Website

- Responsive modern landing pages
- Animated user interface
- Company service showcase
- Technical blog platform
- Career listings
- Contact & inquiry forms
- SEO optimized pages
- Dynamic metadata
- Mobile-first design

### 📝 Blog Management

- Rich text editor
- Image uploads
- Draft & publish workflow
- SEO-friendly URLs
- Reading time estimation
- Category management

### 💼 Careers

- Career posting system
- Application management
- Resume uploads
- Admin controls

### 💳 Client Billing

- Invoice management
- Stripe payment integration
- Secure checkout
- PDF invoice generation
- Payment tracking

### 🔐 Admin Dashboard

- Secure authentication
- Dashboard analytics
- User management
- Blog management
- Career management
- Invoice management
- Site settings
- Role-based administration

---

## Tech Stack

### Frontend

- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

### Backend

- Next.js API Routes
- Prisma ORM
- PostgreSQL (Neon)
- Clerk Authentication

### Cloud & Infrastructure

- Vercel
- Cloudflare R2
- Stripe
- GitHub

---

## Project Structure

```
app/
components/
lib/
prisma/
public/
hooks/
types/
styles/
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm / pnpm / yarn / bun
- PostgreSQL database
- Cloudflare R2 Bucket
- Stripe Account
- Clerk Project

### Installation

Clone the repository

```bash
git clone https://github.com/yourusername/pakhreen.git
```

Navigate into the project

```bash
cd pakhreen
```

Install dependencies

```bash
npm install
```

Create your environment file

```bash
cp .env.example .env
```

Generate Prisma Client

```bash
npx prisma generate
```

Push the database schema

```bash
npx prisma db push
```

Start the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## Environment Variables

Create a `.env` file and configure:

```env
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=

NEXT_PUBLIC_APP_URL=
```

---

## Scripts

```bash
npm run dev        # Development server

npm run build      # Production build

npm run start      # Production server

npm run lint       # Lint project

npx prisma generate

npx prisma db push
```

---

## Performance

- Server Components
- Image optimization
- Dynamic metadata
- Responsive layouts
- Lazy loading
- Optimized fonts
- SEO best practices
- Modern React architecture

---

## Deployment

The application is designed for deployment on **Vercel**.

Production services include:

- Vercel
- Neon PostgreSQL
- Cloudflare R2
- Clerk Authentication
- Stripe Payments

Deploy with:

```bash
npm run build
```

or directly through GitHub integration with Vercel.

---

## Future Roadmap

- Client Portal
- Business Analytics Dashboard
- CRM Integration
- Automated Email Workflows
- AI-assisted Content Management
- Team Collaboration Tools
- Subscription Billing
- Customer Support Portal

---

## Contributing

Contributions, ideas, and suggestions are always welcome.

If you'd like to improve the project:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

## License

This project is licensed under the **MIT License**.

---

## Developed By

**Mark Tamang**

Founder & Software Engineer

**Pakhreen**

Building software that empowers businesses through thoughtful design, modern engineering, and scalable cloud solutions.

---

<p align="center">
Made with ❤️ using Next.js, TypeScript, Prisma, PostgreSQL, and Vercel.
</p>
