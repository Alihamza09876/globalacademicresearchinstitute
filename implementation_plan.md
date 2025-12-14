# Migration to React Implementation Plan

## Completed Tasks
1.  **Project Initialization**: Created `garicom-react` using Vite.
2.  **Asset Migration**: Copied `assets`, `uploads`, and `images` to `public` directory.
3.  **HTML Structure Migration**:
    *   `index.html`: Ported head (meta, css, legacy js) and legacy scripts.
    *   `main.jsx`: Wrapped app in `BrowserRouter`.
4.  **Component Creation**:
    *   `Header.jsx` & `Footer.jsx`: Extracted from layout.
    *   `Sidebar.jsx`: Created reusable sidebar component (used in Home and About).
    *   `Home.jsx`: Main landing page with Carousel, Info, Conference Table, and Partner Slider.
    *   `About.jsx`: About Us page with static content and Sidebar.
    *   `ContactUs.jsx`: Contact page with layout and form structure.
    *   `Speakers.jsx`: Speakers list page (using data array for scalability).
5.  **Routing**:
    *   Configured `react-router-dom` in `App.jsx` for `/`, `/about`, `/contact-us`, `/speakers`.

## Remaining / Recommended Tasks
1.  **Data Extraction**:
    *   Extract all speakers from `speakers.html` into `src/data/speakers.json` or similar and import in `Speakers.jsx`.
    *   Extract conference schedule data from `Home.jsx` into a data file.
2.  **Legacy Script Handling**:
    *   The app currently relies on jQuery and Bootstrap JS for carousels/sliders (`index.html`).
    *   *Recommendation*: Replace `slick.js` and Bootstrap Carousel with React-native libraries (e.g., `react-slick`, `react-bootstrap`) for better performance and state management.
3.  **Additional Pages**:
    *   Create components for `Research Library`, `History`, `Privacy Policy`, etc., following the `About.jsx` pattern.
4.  **Dynamic Features**:
    *   Implement form handling for Contact Us (currently just HTML form).
    *   Implement "Search" functionality.
5.  **CSS Refactoring**:
    *   Currently using global CSS from `stylesc619.css`. Consider modularizing CSS or using CSS Modules/Tailwind in the future.
