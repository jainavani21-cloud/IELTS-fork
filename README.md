# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

`````js
export default defineConfig([
  globalIgnores(['dist']),
  {
    ````markdown
    # IELTS Mastery Institute – Landing Page

    A modern, responsive landing experience for a fictional IELTS coaching institute, built with **React**, **Vite**, **Tailwind CSS v4**, and **Bootstrap 5.3**. The page highlights hero messaging, feature highlights, student testimonials, and contact details for prospective learners.

    ## 🚀 Tech stack

    - React 19 with TypeScript (Vite)
    - Tailwind CSS v4 (via `@tailwindcss/vite`)
    - Bootstrap 5.3 (utility grid + components)
    - Responsive design with fluid layouts, glassmorphism accents, and gradient highlights

    ## 🛠️ Getting started

    ```bash
    npm install
    npm run dev
    ```

    Open the dev server URL printed in the terminal (default: http://localhost:5173) to preview the page. Build for production with `npm run build` and preview the static output using `npm run preview`.

    ## 💡 Design choices

    - **Dual utility systems**: Tailwind drives fine-grained spacing, color, and modern effects while Bootstrap powers the grid, ratios, and badges.
    - **Hero with social proof**: Large typography, gradient badge, and quick stats to build trust immediately.
    - **Feature masonry**: Four glassmorphism cards emphasize the blended coaching approach.
    - **Programs spotlight**: Mixed media section pairs a video embed with tiered program descriptions.
    - **Testimonials carousel feel**: Three balanced cards with quotes and band scores for credibility.
    - **Accessible palette**: High-contrast slate background with vibrant accent gradients to maintain readability.

    ## 📦 Project structure

    - `src/components/` – UI building blocks (Navbar, Hero, FeatureCard, Testimonials, Footer)
    - `src/pages/HomePage.tsx` – Home layout composition and section data
    - `src/index.css` – Tailwind base layers and bespoke utility styles

    ## 📤 Publishing

    To publish this project under your GitHub account:

    ```bash
    git init
    git add .
    git commit -m "feat: build IELTS institute landing page"
    git remote add origin https://github.com/<your-username>/ielts-mastery-landing.git
    git push -u origin main
    ```

    Replace `<your-username>` with your GitHub handle. Once pushed, share the repository URL wherever required.
    ````
])
`````
