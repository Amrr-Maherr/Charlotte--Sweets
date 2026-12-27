# Charlotte Sweets Admin Dashboard

A Next.js admin dashboard for a multi-branch sweets and flowers business. Owners and managers use it to run branches, staff, products, banners, orders and payment reports from one place.

## Features

- **Login and session:** token-based sign-in, logout, profile page and password change.
- **Home overview:** statistics cards, an orders pie chart (Recharts) and lists of pending requests.
- **Branches:** add, edit and delete branches, with an interactive map (Leaflet and address search) to pick and view locations.
- **People:** manage managers, sales staff, chefs and delivery representatives. Approve or reject pending manager and sales sign-ups, and open a details page for each person.
- **Products and categories:** manage products, flowers and specialties, and see all product requests with image, type and branch.
- **Ads:** create, update and delete banner ads, with a details page for each.
- **Order workflow:** separate views for new, pending, completed, delivered, rejected and returned orders, plus an all-requests list and an order details page.
- **Payments and business:** payment reports and business data with deposit, remaining amount and total price per order.
- **UI:** responsive Bootstrap layout, sidebar and navbar, framer-motion animations, toast and SweetAlert2 messages, loading spinners and a 404 page.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Bootstrap 5, Font Awesome 4.7, one CSS file per feature |
| HTTP | Axios |
| Maps | Leaflet, React Leaflet, leaflet-geosearch |
| Charts | Recharts |
| Motion and feedback | framer-motion, react-hot-toast, SweetAlert2, react-spinners |
| Dates | moment, react-datepicker |
| Demo API | json-server |

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/Amrr-Maherr/charlotte--sweets.git
cd charlotte--sweets
npm install
npm run demo
```

`npm run demo` starts the demo API on port 4000 and the app on http://localhost:3000 at the same time. Sign in with any email and password: the demo API accepts every combination and returns a token.

To run the two halves separately:

```bash
npm run demo:api   # json-server on http://localhost:4000
npm run dev        # Next.js on http://localhost:3000
```

### Pointing at a real backend

The app reads its API base URL from `NEXT_PUBLIC_API_URL` and falls back to the demo API at `http://localhost:4000/api`:

```bash
NEXT_PUBLIC_API_URL=https://management.mlmcosmo.com/api npm run dev
```

Nothing else changes: the endpoints, headers and payloads are the same.

## Demo data

`demo/db.json` is sample data shaped like the real API: branches, managers, chefs, sales staff, delivery representatives, products, flowers, specialties, banners, orders in every state, payment reports and business totals. `demo/routes.json` maps the API paths onto those collections and `demo/middleware.js` answers the action endpoints (login, logout, accept/reject, store, password change) so the whole interface can be walked without a backend.

It is demo data only. No real customer, order or payment record is in this repository.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run demo` | Demo API and dev server together |
| `npm run demo:api` | Demo API only (json-server) |

## Project structure

```
app/                      routes only (App Router)
  layout.tsx              html shell, global CSS, Bootstrap JS loader
  page.tsx                login screen
  not-found.tsx           404
  dashboard/
    layout.tsx            sidebar + navbar shell
    home/page.tsx         one folder per route, same URLs as before
    branches/page.tsx
    branch-details/[id]/page.tsx
    ...
src/
  features/               one folder per feature
    branches/
      BranchesPage.tsx    container: state, API calls, handlers
      components/         presentational pieces (props only)
    orders/               every order list and the order details page
    ...
  components/             shared pieces: NavBar, SideBar, Loader, AddButton
  lib/                    API base URL and the auth token helpers
  styles/                 CSS, one file per feature
  assets/                 images and icons
demo/                     json-server demo API
```

Each feature keeps its own components and styles. Pages hold the data and the state; the components under `components/` only render what they are given.

## Backend

The original app talks to a REST API at `https://management.mlmcosmo.com/api` (branches, managers, sales, chefs, banners, orders, reports and more). That API is not part of this repository. The login response token is saved in `localStorage` under `AuthToken` and sent as a Bearer header with each request.

## Author

Built by [Amr Maher](https://github.com/Amrr-Maherr), front-end developer.
