# FakeStore — React Router Product Catalog

A modern, responsive single-page e-commerce storefront built with **React**, **Vite**, **React Router**, and **Tailwind CSS**. The application fetches live product data from the FakeStore API and demonstrates client-side routing architecture, URL-synchronized filtering, and dynamic detail views.

**Live Demo:** [https://Engy2003.github.io/fakestore-react-router/](https://Engy2003.github.io/fakestore-react-router/)

---

## Key Features

- **Declarative Routing (`createBrowserRouter`):** Structured route hierarchy using React Router's data router API.
- **Persistent Shell Layout (`MainLayout` & `Outlet`):** Sticky navigation bar with automatic active route highlighting via `NavLink` (`end` prop applied on the root route).
- **Live Product Catalog (`/products`):** Fetches and renders products from `fakestoreapi.com/products` using unique database IDs (`product.id`) as React reconciliation keys, complete with loading states, error handling, and `AbortController` request cleanup.
- **URL-Driven Category Filtering (`useSearchParams`):** Synchronizes selected product categories directly with URL query parameters (`?category=...`), preserving filter state across page reloads and browser history navigation.
- **Dynamic Product Details (`/products/:id`):** Extracts route parameters via `useParams` to fetch and display individual product specifications, ratings, and descriptions.
- **Programmatic History Navigation (`navigate(-1)`):** Back navigation button that returns users to their exact previous view and active category filter.
- **Custom 404 Catch-All Route (`*`):** Gracefully handles undefined paths with a dedicated Not Found screen.

---

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Routing:** React Router (`createBrowserRouter`, `NavLink`, `Link`, `Outlet`, `useParams`, `useSearchParams`, `useNavigate`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Data Source:** [FakeStore API](https://fakestoreapi.com/)

---

## Project Structure

```text
src/
├── components/
│   └── Navbar.jsx
├── layouts/
│   └── MainLayout.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   └── NotFound.jsx
├── App.jsx
├── index.css
└── main.jsx