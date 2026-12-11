# Kharcha — Personal Expense Tracker

A clean, lightweight React application for tracking daily expenses, managing spending history, and viewing real-time totals—with automatic browser persistence via `localStorage`.

**Live Link:** [View Live Demo](https://kharch-a.vercel.app)

## Features

- **Add, Edit & Delete Expenses:** Create new expense entries with a title, amount (in Rs.), category, date, and optional description, or edit/remove existing entries anytime.
- **Live Total Calculation:** Automatically calculates and displays total spending in the header whenever expenses are recorded.
- **Live Summary Cards:** Automatically tracks and displays your highest-spending category (with its share of total expenses), average expense across entries, and most recent expense.
- **Client-Side Validation:** Instant, inline field validation without page reloads.
- **Persistent Storage:** Automatically saves and restores all expense records in `localStorage` so data stays intact across page refreshes.
- **Responsive Design:** Scales smoothly across mobile, tablet, and desktop screens using CSS Modules and fluid sizing.

## Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`, `useRef`)
- **Styling:** CSS Modules (`*.module.css`)
- **Storage:** Browser `localStorage`
- **Build Tool:** Vite (or Create React App)

## Getting Started

### Prerequisites

Make sure you have **Node.js** (v18 or higher recommended) and **npm** installed on your machine.

### Installation & Setup

1. **Clone the repository on the `Assignment-09` branch:**

   ```bash
   git clone -b Assignment-09 https://github.com/ahmedimran9062/JS-Advanced-Assignments.git
   cd JS-Advanced-Assignments
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   _(If your project uses Create React App instead of Vite, run `npm start`.)_

4. **Open in your browser:**
   Visit the local URL shown in your terminal (typically `http://localhost:5173` for Vite or `http://localhost:3000` for CRA).

## Building for Production

To create an optimized production bundle:

```bash
npm run build
```

The compiled files will be generated in the `dist/` (or `build/`) directory, ready for deployment on Vercel, Netlify, or GitHub Pages.

## Project Structure

```
src/
├── assets/          # Logos and static SVG icons
├── components/      # UI components (Header, ExpenseForm, ExpenseList, etc.)
├── App.jsx          # Root component
└── main.jsx         # Application entry point
```
