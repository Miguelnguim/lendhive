# Lendhive

Property rental web application where users can list a property, search listings, add favorites and book a stay.

> **Learning project.** I built this application while following a public Next.js 13 tutorial, to practice the App Router, authentication, a MongoDB database with Prisma, and image uploads. It is not a production application.

## Features

- Registration and login with email and password, GitHub or Google (NextAuth)
- Create a property listing in a step-by-step modal: category, location, capacity, photo, title, description and price
- Browse listings by category and search by location, dates and capacity
- Listing page with an interactive map (Leaflet)
- Book a stay with a date range and total price
- Favorites, trips, reservations and "my properties" pages, protected by authentication middleware
- Image upload with Cloudinary

## Tech stack

| Area | Technologies |
|---|---|
| Framework | Next.js 13 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS |
| Authentication | NextAuth.js with the Prisma adapter (credentials, GitHub, Google) |
| Database | MongoDB with Prisma |
| Other | Cloudinary (images), Leaflet and React Leaflet (maps), React Hook Form, React Hot Toast |

## Project structure

```
app/
  api/            Route handlers: register, listings, reservations, favorites
  components/     UI components (navbar, modals, inputs, listings)
  listings/       Listing details page
  favorites/ trips/ reservations/ properties/   Authenticated pages
  actions/        Server-side data helpers
pages/api/auth/   NextAuth configuration
prisma/           Prisma schema (User, Account, Listing, Reservation)
middleware.ts     Protects the authenticated routes
```

## Getting started

Requirements: Node.js 18 or later, a MongoDB database, and a Cloudinary account.

```bash
npm install
cp .env.example .env     # then fill in your own values
npx prisma generate
npx prisma db push
npm run dev
```

The application runs on http://localhost:3000.

## Environment variables

See [.env.example](.env.example). Real values must never be committed: `.env` is ignored by Git.

## Limitations

- No automated tests
- Learning project: not hardened for production use
