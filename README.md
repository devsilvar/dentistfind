# Dental Practice Summary Card

A visually polished, responsive React component designed to display key performance metrics for dental practices. This project demonstrates a clean, component-based approach to building dashboard UI elements without heavy external dependencies.

## 🚀 Project Overview

The goal was to build a reusable "Practice Summary Card" component that displays critical business intelligence data, similar to what might appear in a PracticeFuel dashboard.

**Key Features Implemented:**
- **Header:** Practice name and location.
- **Key Metrics:** New patients, appointments, conversion rate, and show rate.
- **Status Indicator:** Dynamic visual badge (High Performer, Stable, At Risk) based on performance logic.
- **Trend Visualization:** A minimalist SVG sparkline showing 6-month performance trends.
- **Recommendations:** Actionable insights based on the data.

## 🛠 Tech Stack

- **React & TypeScript:** For robust, type-safe UI components.
- **Tailwind CSS:** For rapid, consistent styling and responsiveness.
- **Vite:** For a fast development environment.
- **Custom SVG:** For lightweight data visualization (no chart libraries).

## � Getting Started

Follow these steps to run the project locally:

1.  **Clone the repository** (if applicable) or navigate to the project directory.
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```
4.  Open your browser and navigate to `http://localhost:5173` to view the dashboard.

## �💡 Implementation Decisions

### Component Structure
I adopted a "Composite Component" pattern to keep the code clean and maintainable. instead of one massive file, I broke the card down into smaller, focused sub-components:
- `PracticeSummaryCard` (Parent wrapper)
- `MetrisGrid` (The 2x2 data layout)
- `StatusBadge` (Logic for Red/Green/Gray states)
- `TrendBarChart` (The SVG visualization)

This makes the code easy to read and allows teams to work on different parts of the card simultaneously if needed.

### Styling with Tailwind
I chose Tailwind CSS because it allows for rapid iteration and ensures consistency. I set up a global font (Montserrat) in the config to maintain the brand aesthetic across the app. The grid system was used to ensure the metrics line up perfectly on all screen sizes.

### Data Visualization
For the trend line, I built a custom SVG sparkline instead of reaching for a heavy library like Recharts or D3.
- **Why?** It keeps the bundle size tiny and gives me 100% control over the visual.
- **Improvement:** Right now it's purely visual. If I had more time, I would add interactivity—like a tooltip that appears when you hover over the line to show the exact number for that month. I'd also add accessibility features, like an `aria-label` describing the trend for screen readers.

## 📈 Scaling & Real-World Use

Since the card is self-contained, scaling is straightforward. You simply import the `<PracticeSummaryCard />` into any dashboard layout and pass it the data prop.

**Future additions for a production environment:**
1.  **Loading & Error States:** I would wrap the component in a `Suspense` boundary or add internal loading skeletons since data would likely come from an API.
2.  **Advanced Visualization:** For more complex data, I might switch to D3.js or Recharts to easier handle scaling axes and complex interactions, which ensures the dashboard remains useful as data density grows.

## ⏱️ Time Management

- **Setup & Design Research (~50m):** Understanding requirements and deciding on the visual direction.
- **Layout Implementation (~30m):** Building the responsive grid and structure.
- **Styling & Polish (~40m):** Refining the Tailwind classes, colors, and shadows.
- **Documentation (~15m):** Writing this README and cleaning up code comments.
