# 🌌 NASA Astronomy Picture of the Day (APOD)

A modern, high-performance web application built with **React** and **Vite** that interfaces with [NASA's Open APIs](https://api.nasa.gov/) to present daily astronomical imagery, videos, and scientific explanations.

![React](https://img.shields.io/badge/React-18.x-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff?logo=vite)

## Preview

<img width="1469" height="871" alt="Screenshot 2026-12-30 at 11 50 32 AM" src="https://github.com/user-attachments/assets/827252e2-0af4-4a92-8c88-37a63861e22c" />

---

## 🛰️ Core Features

- 📅 **Historical Exploration:** Seamlessly pick any date dating back to June 16, 1995 (the inception of the NASA APOD program) to fetch past entries.
- 🔀 **Cosmic Discovery (Randomizer):** Fetch non-sequential APOD entries to surface lesser-known space imagery and historical archives.
- 📹 **Mixed Media Support:** Native handling for both high-resolution static imagery and embedded media (YouTube/Vimeo clips).
- 💾 **Local Caching & State Management:** Caches API requests locally to reduce unnecessary network overhead and respect NASA API rate limits.
- 📱 **Adaptive UI:** Fully responsive design styled with seamless layout transitions for desktop, tablet, and mobile viewports.

---

## 📐 Architecture & Design Decisions

### 1. Component Structure
The project separates concerns between UI rendering, layout control, and data fetching:

- **`App.jsx`**: Manages top-level state (selected date, active APOD payload, loading/error flags).
- **`Main.jsx` / Hero Banner**: Renders full-screen media with dynamic image/iframe fallbacks based on `media_type`.
- **`Sidebar.jsx`**: Handles contextual metadata display (explanation, date, title) with expandable overlay controls.
- **`Footer.jsx`**: Provides intuitive interaction triggers for randomizing queries or opening detailed info panels.

### 2. API Integration & Error Handling
- **API Endpoint:** `https://api.nasa.gov/planetary/apod`
- **Media Fallbacks:** Handles cases where NASA's payload returns video URLs instead of image sources, embedding responsive iframe media containers accordingly.
- **Rate Limit Resilience:** Gracefully handles API key throttles with user-facing notification states.

---

## 📂 Project Directory Overview

```text
nsas-apod-app/
├── public/          # Static public assets & favicon
├── src/
│   ├── assets/      # Vector icons, fallback graphics, and global styles
│   ├── components/  # Core UI components
│   │   ├── Main.jsx        # Primary image/video display stage
│   │   ├── Sidebar.jsx     # Detailed description and metadata pane
│   │   └── Footer.jsx      # Navigation bar & date/random controls
│   ├── App.jsx      # Core logic, side effects, and state hydration
│   ├── index.css    # Global styling rules & CSS variables
│   └── main.jsx     # React DOM initialization & root mount
├── package.json     # Project dependencies & build scripts
└── vite.config.js   # Vite bundler configuration
```

## 📡 NASA APOD API Data Structure

The application consumes and parses JSON responses structured like the following schema:

```json
{
  "copyright": "Alan Dyer",
  "date": "2026-11-04",
  "explanation": "Detailed scientific description of the celestial event...",
  "hdurl": "[https://apod.nasa.gov/apod/image/.../example_hd.jpg](https://apod.nasa.gov/apod/image/.../example_hd.jpg)",
  "media_type": "image",
  "service_version": "v1",
  "title": "Cosmic Reflection in Orion",
  "url": "[https://apod.nasa.gov/apod/image/.../example.jpg](https://apod.nasa.gov/apod/image/.../example.jpg)"
}
```

Imagery Credit: All photographs and imagery remain the property of their respective photographers, astrophotographers, and NASA.
