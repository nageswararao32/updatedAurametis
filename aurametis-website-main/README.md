# Aurametis - Build Smarter. Scale Faster.

Welcome to the official repository for the **Aurametis** corporate platform. This is a modern, high-performance single-page application designed to showcase our AI services, products, and engineering capabilities.

It is built with **React**, **TypeScript**, and the latest **Tailwind CSS v4**, featuring a high-contrast dark mode optimized for tech-forward clients.

## 🚀 Key Features

* **Modern AI-First UI:** A sleek, responsive interface designed with a "Dark Mode First" philosophy using Tailwind CSS v4.
* **Dynamic Theming:** Seamless toggle between Light and Dark themes with persistent state.
* **Smooth Animations:** Powered by `framer-motion` for complex 3D visualizations and page transitions.
* **Context-Driven Data:** Centralized state management for dynamic content loading (Services, Projects, Jobs).
* **SEO Optimized:** Integrated with `react-helmet-async` for managing dynamic meta tags.
* **Performance:** Built on Vite for lightning-fast HMR and optimized production builds.

## 🛠️ Tech Stack

* **Core:** React 18, TypeScript
* **Styling:** Tailwind CSS v4 (using `@tailwindcss/vite`)
* **Routing:** React Router DOM
* **Animations:** Framer Motion
* **Icons:** Lucide React
* **Build Tool:** Vite

## 📋 Prerequisites

Ensure you have the following installed:
* [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
* [npm](https://www.npmjs.com/) (usually bundles with Node.js)

## 💻 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-org/aurametis.git](https://github.com/your-org/aurametis.git)
    cd aurametis
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    The app will start at `http://localhost:5173` (or the port specified in your CLI).

4.  **Build for Production:**
    ```bash
    npm run build
    ```
    This compiles the app into the `dist` folder, fully optimized for deployment.

5.  **Preview Production Build:**
    ```bash
    npm run preview
    ```

## 📂 Project Structure

```text
├── src/
│   ├── assets/           # Static assets (Logos, Images)
│   ├── components/       # Reusable UI components (Navbar, Footer, Hero)
│   ├── context/          # Global State (DataContext)
│   ├── hooks/            # Custom hooks (useTheme, etc.)
│   ├── pages/            # Page Views (Home, Careers, Legal)
│   ├── types/            # TypeScript interfaces
│   ├── api/              # API Client / Data fetchers
│   ├── App.tsx           # Main Application Layout
│   ├── main.tsx          # Entry Point
│   └── index.css         # Global Styles & Tailwind Configuration
├── public/               # Public assets (favicon.svg, robots.txt)
└── vite.config.ts        # Vite Configuration

## 📝 License

© AuraMetis. All rights reserved.
This project is proprietary and not intended for public redistribution.

---
Built with by Aurametis Engineering Team.
