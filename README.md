# The Docket

A todo app interface built with React, designed in an editorial style: big type, a bold colour palette and a layout that changes with each todo's priority.

This version is the **UI only**. The todos shown are fixed examples, and the form, search, filters and card buttons don't do anything yet.

## Screenshots

### Desktop

![Desktop view](screenshots/desktop.png)

### Mobile

![Mobile view](screenshots/mobile.png)

## What's in the UI

- Header with the app title and date
- Stats for total, active and completed todos
- Add todo form with a title, description, priority dropdown and add button
- Search bar
- Filter buttons: All, Active and Completed
- Todo cards for high, medium, low and completed todos, each with Complete (or Undo), Edit and Delete buttons
- Responsive layout for desktop, tablet and mobile

## Built with

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- JavaScript
- Plain CSS, with a CSS file for each component
- Google Fonts: Fraunces and DM Sans

## Getting started

You need [Node.js](https://nodejs.org/) installed.

1. Clone the repository

   ```bash
   git clone https://github.com/ahmedimran9062/JS-Advanced-Assignments.git
   ```

2. Go into the project folder

   ```bash
   cd JS-Advanced-Assignments
   ```

3. Install the dependencies

   ```bash
   npm install
   ```

4. Start the development server

   ```bash
   npm run dev
   ```

5. Open the address shown in the terminal, usually `http://localhost:5173`

### Other commands

| Command           | What it does                  |
| ----------------- | ----------------------------- |
| `npm run build`   | Builds the app for production |
| `npm run preview` | Previews the production build |

## Project structure

```
src/
├── components/
│   ├── Header/
│   ├── Stats/
│   ├── TodoForm/
│   ├── SearchBar/
│   ├── FilterButtons/
│   ├── TodoList/
│   └── TodoCard/
├── pages/
│   └── Home/
├── App.jsx
├── main.jsx
└── index.css
```

Each component folder holds its own `.jsx` and `.css` files. Global styles, such as colours, fonts, spacing and button styles, are in `index.css` as CSS variables.

## Design notes

- **Fonts:** Fraunces for headings and DM Sans for body text
