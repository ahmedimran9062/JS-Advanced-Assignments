# Cimera

A clean, responsive weather app. Search any city and see the current conditions plus a 5-day forecast, with light/dark themes and °C/°F units. Built with plain HTML, CSS and JavaScript (no frameworks, no build step, no API key).

## Features

- **City search** – type a city or place name and get its weather. The app opens on Karachi by default.
- **Current conditions** – temperature, weather description, today's low/high, and a dot on a range bar showing where the current temperature sits between them.
- **Metric cards** – feels like, humidity (with a progress bar), wind, and precipitation, each with a short plain-English message (e.g. "Light breeze", "No precipitation right now").
- **5-day forecast** – one row per day with icon, condition, high/low, and a range bar that shows each day's temperature span relative to the whole week.
- **°C / °F toggle** – switches temperatures instantly. Wind switches between km/h (°C) and mph (°F) along with it.
- **Light and dark theme** – toggled with the round button in the header, with a smooth view transition where the browser supports it.
- **Remembers your choices** – theme and unit are saved in `localStorage`, so they persist between visits.
- **Friendly error handling** – the search box turns red and shakes, with a message in the placeholder, if the city isn't found, the search fails, or the connection drops.
- **Loading state** – the search button shows a spinning loader while data is being fetched.

## Tech Stack

| Part | What it's used for |
| --- | --- |
| HTML5 | Page structure, with semantic elements (`header`, `main`, `section`, `footer`) |
| CSS3 | Grid and Flexbox layout, CSS variables for theming, `clamp()` for fluid sizing, media queries, keyframe animations |
| JavaScript (ES6+) | `fetch` with `async`/`await`, DOM rendering with template literals, `localStorage` |
| [Open-Meteo](https://open-meteo.com/) | Free weather and geocoding APIs (no key required) |
| [Lucide](https://lucide.dev/) | Icon set, loaded from a CDN |
| Google Fonts | Inter (body text) and Instrument Serif (large numbers and headings) |

### How It Works

1. On load, the app fetches weather for **Karachi** and renders the page.
2. When you search, `getCity()` calls the Open-Meteo **Geocoding API** to turn the name into latitude and longitude (first match only).
3. `getWeather()` sends those coordinates to the Open-Meteo **Forecast API**, asking for current conditions (temperature, feels-like, humidity, precipitation, wind, weather code, day/night) and 5 days of daily weather code and min/max temperature.
4. `formattedData()` reshapes the raw response into a simpler object, and `weatherIcoDisc()` maps Open-Meteo's numeric weather codes to a description and a Lucide icon (day and night variants where relevant).
5. `renderPage()` and `renderForecast()` build the HTML for the hero card, metric cards, footer and forecast list, then `lucide.createIcons()` swaps the icon tags for real SVGs.
6. Data is always stored in Celsius and km/h. The unit toggle only converts values at display time, so switching units re-renders instantly without another network request.


## Data and Credits

- Weather and geocoding data by [Open-Meteo.com](https://open-meteo.com/) (linked in the page footer).
- Icons by [Lucide](https://lucide.dev/).
- Fonts: [Inter](https://fonts.google.com/specimen/Inter) and [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif).

