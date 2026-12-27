# Charlotte Sweets Admin Dashboard

A Next.js admin dashboard for a multi-branch sweets and flowers business. Owners and managers run branches, staff, products, banners, orders and payment reports from one place.

Originally a Create React App project; it now runs on the Next.js App Router with TypeScript, the same screens and the same styling.

![Login screen](docs/screenshots/login.png)

## Features

- **Login and session:** token-based sign-in, logout, profile page and password change.
- **Home overview:** statistics cards, an orders pie chart (Recharts) and lists of pending requests.
- **Branches:** add, edit and delete branches, with an interactive map (Leaflet and address search) to pick and view locations.
- **People:** managers, sales staff, chefs and delivery representatives, with approve/reject for pending sign-ups and a details page for each person.
- **Products and categories:** products, flowers and specialties, plus every product request with image, type and branch.
- **Ads:** create, update and delete banner ads, each with a details page.
- **Order workflow:** separate views for new, pending, completed, delivered, rejected and returned orders, an all-requests list and an order details page.
- **Payments and business:** payment reports and business data with deposit, remaining amount and total price per order.
- **UI:** responsive Bootstrap layout, sidebar and navbar, framer-motion animations, toast and SweetAlert2 messages, loading spinners and a 404 page.

## Screens

| Home | New orders |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![New orders](docs/screenshots/new-orders.png) |

| Branches | Branch details |
| --- | --- |
| ![Branches](docs/screenshots/branches.png) | ![Branch details](docs/screenshots/branch-details.png) |

| Managers | Chefs |
| --- | --- |
| ![Managers](docs/screenshots/managers.png) | ![Chefs](docs/screenshots/chefs.png) |

| Delivery representatives | Sales |
| --- | --- |
| ![Delivery](docs/screenshots/delivery.png) | ![Sales](docs/screenshots/sales.png) |

| Products | Ads |
| --- | --- |
| ![Products](docs/screenshots/products.png) | ![Ads](docs/screenshots/ads.png) |

| Specialties | Flowers |
| --- | --- |
| ![Specialties](docs/screenshots/specialties.png) | ![Flowers](docs/screenshots/flowers.png) |

| All requests | Order details |
| --- | --- |
| ![All requests](docs/screenshots/all-requests.png) | ![Order details](docs/screenshots/order-details.png) |

| Payment reports | Business |
| --- | --- |
| ![Payment reports](docs/screenshots/payment-reports.png) | ![Business](docs/screenshots/business.png) |

| Profile | |
| --- | --- |
| ![Profile](docs/screenshots/profile.png) | |

Every screenshot above is the running app against the demo API in this repository, not a mock-up.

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
git clone https://github.com/Amrr-Maherr/Charlotte--Sweets.git
cd Charlotte--Sweets
npm install
npm run demo
```

`npm run demo` starts the demo API on port 4000 and the app on http://localhost:3000 at the same time. Sign in with any email and password: the demo API accepts every combination and returns a token.

Run the two halves separately if you prefer:

```bash
npm run demo:api   # json-server on http://localhost:4000
npm run dev        # Next.js on http://localhost:3000
```

### Pointing at a real backend

The app reads its API base URL from `NEXT_PUBLIC_API_URL` and falls back to the demo API:

```bash
NEXT_PUBLIC_API_URL=https://management.mlmcosmo.com/api npm run dev
```

Nothing else changes: endpoints, headers and payloads are the same.

## Demo data

`demo/db.json` is sample data shaped like the real API: branches, managers, chefs, sales staff, delivery representatives, products, flowers, specialties, banners, orders in every state, payment reports and business totals.

`demo/routes.json` maps the API paths onto those collections, and `demo/middleware.js` answers the action endpoints (login, logout, accept/reject, store, password change) so the whole interface can be walked without a backend.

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
      components/
        BranchesView.tsx  presentational: renders the props it is given
    orders/               every order list and the order details page
    ...
  components/             shared pieces: NavBar, SideBar, Loader, AddButton
  lib/                    API base URL and the auth token helpers
  styles/                 CSS, one file per feature
  assets/                 images and icons
demo/                     json-server demo API
docs/screenshots/         screenshots used in this README
```

Each feature owns its container, its presentational components and its styles. Containers hold the state, the effects and the API calls; the components under `components/` only render what they are given.

## Notes on the port

- `localStorage` is read through `src/lib/auth.ts`, because the token cannot be read while Next renders on the server.
- The two map pages (branches and order details) load client-only, because Leaflet touches `window` when it is imported.
- Bootstrap's JavaScript is loaded after mount in `BootstrapClient`, so modals and the offcanvas menu keep working.

## Backend

The app talks to a REST API at `https://management.mlmcosmo.com/api` (branches, managers, sales, chefs, banners, orders, reports and more). That API is not part of this repository. The login response token is saved in `localStorage` under `AuthToken` and sent as a Bearer header with each request.

## Author

Built by [Amr Maher](https://github.com/Amrr-Maherr), front-end developer.
