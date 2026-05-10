# Jokes Viewer Application 🎭

A modern, responsive, and beautifully animated React application built to display random jokes fetched from the FreeAPI. This project focuses on delivering a premium user experience with smooth transitions and an intuitive interface.

## 🚀 Live Demo & Repository
- **Repository:** [https://github.com/Ritesh591/jokes-viewer-freeapi](https://github.com/Ritesh591/jokes-viewer-freeapi)

## ✨ Features

- **Random Joke Fetching:** Uses the `api.freeapi.app` public endpoint to fetch a diverse collection of random jokes.
- **Premium Dark Mode:** A sleek, fully integrated dark mode switch that remembers your preference using local storage.
- **Fluid Animations:** Leveraging Framer Motion for elegant entrance animations, staggering effects, and layout transitions.
- **Responsive Layout:** A masonry-style grid that perfectly adapts to mobile, tablet, and desktop screens.
- **Clean Architecture:** Built using functional components, modern React hooks (`useState`, `useEffect`), and a clean, maintainable structure.

## 🛠️ Technology Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS (v4)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Package Manager:** Bun

## 📦 Local Development

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone git@github.com:Ritesh591/jokes-viewer-freeapi.git
   cd jokes-viewer-application
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Start the development server**
   ```bash
   bun dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the port specified in your terminal) to view the application.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── JokeCard.tsx     # Animated card component for displaying individual jokes
│   └── ThemeToggle.tsx  # Dark/Light mode toggle switch
├── lib/                 # Utility functions
│   └── utils.ts         # clsx and tailwind-merge helper
├── App.tsx              # Main application container and data fetching logic
├── index.css            # Tailwind configuration and base theme variables
└── main.tsx             # Application entry point
```

## 🔌 API Integration

The application integrates with the following endpoint:
`https://api.freeapi.app/api/v1/public/randomjokes`

Since the API returns paginated results, the application dynamically generates a random `page` query parameter (between 1 and 140) alongside a `limit=10` parameter. This ensures that every click of the "Shuffle Jokes" button returns a completely fresh set of jokes.

## 🎨 Design Decisions

- **Color Palette:** carefully selected accessible contrasting colors for both Light and Dark themes to ensure legibility.
- **Typography:** Uses native system fonts (`system-ui`) for the best performance and localized typography experience.
- **State Management:** Handled locally within `App.tsx` as the data scope is strictly limited to the presentation view.

---
*Created as part of a front-end development assignment focusing on API integration, responsive design, and state management.*
