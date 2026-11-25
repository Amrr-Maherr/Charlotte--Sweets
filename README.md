# Charlotte Sweets Admin Dashboard

A React admin dashboard for a multi-branch sweets and flowers business. Owners and managers use it to run branches, staff, products, banners, orders and payment reports from one place.

**Live:** https://charlotte.mlmcosmo.com/ (needs an admin account)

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
| Framework | React 19, Create React App (react-scripts 5) |
| Routing | React Router 7 |
| HTTP | Axios |
| UI | Bootstrap 5, Font Awesome 4.7, framer-motion |
| Maps | Leaflet, React Leaflet, leaflet-geosearch |
| Charts | Recharts |
| Dates and feedback | moment, react-datepicker, react-hot-toast, SweetAlert2, react-spinners |

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/Amrr-Maherr/Charlotte--Sweets.git
cd Charlotte--Sweets
npm install
npm start
```

The app opens at http://localhost:3000. Sign in with an admin account from the backend. The login response token is saved in `localStorage` (`AuthToken`) and sent with each request. No `.env` file is needed.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Run the dev server |
| `npm run build` | Create a production build |
| `npm test` | Run tests |

## Project structure

```
src/
  Pages/Dashboard/   Page for each section (Home, Branches, Managers, Orders, ...)
  Components/        Shared pieces (SideBar, NavBar, Chart, OrderBox, ...)
  Style/             CSS for each page and component
  Assets/            Images and icons
  App.js             Routes
```

## Backend

The app talks to a REST API at `https://management.mlmcosmo.com/api` (branches, managers, sales, chefs, banners, orders, reports and more). The API is not part of this repo, so you need access to it to see real data.

## Author

Built by [Amr Maher](https://github.com/Amrr-Maherr), front-end developer.
