# Modern Developer Portfolio

A sleek, responsive, and modern portfolio for Frontend Developers, designed with minimal aesthetics and state-of-the-art tech.

## Features
- **React.js & Vite**: Lightning-fast performance and clean development experience.
- **Tailwind CSS & Material UI**: Power of utility-first CSS paired with custom-designed Material components.
- **Framer Motion**: Smooth scroll, page transitions, hover effects, and progressive reveals.
- **Dark/Light Mode**: Full theme customization context.
- **Fully Responsive**: Mobile-first design principles.
- **Dynamic Scroll Progress & Navigation**.

## Requirements
- Node.js (v18 or higher recommended)
- npm or yarn

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run in Development Mode**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for Production**
   ```bash
   npm run build
   ```
   This will generate a `dist/` folder ready for deployment on Vercel, Netlify, or standard web servers.

## Updating Content
All data for the portfolio such as Personal Info, Projects, Experience, and Skills is kept in a centralized data file:
Go to `src/data/portfolioData.js` to modify text, upload image links, and re-arrange sections without touching the core UI components.

## Recommended Additions
- Replace standard image links in `portfolioData.js` with your real project screenshots.
- Connect the contact form using a service like **EmailJS** inside `Contact.jsx`'s `handleSubmit` function.
