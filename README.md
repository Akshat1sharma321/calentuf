# 3D Interactive React Calendar

A beautifully immersive, responsive 3D calendar application built with React and Tailwind CSS. The app features native dark/light styling capabilities, dynamic date-range selection, event notes, and Indian Gazetted Holiday tracking wrapped within an interactive 3D spiral-binder visual.

## Features 

- **Date Range Selector**: Dynamically select dates by picking start and end ranges; easily track the duration of events natively.
- **Dark Mode Support**: Beautiful high-contrast dark and bright frosted-glass light themes, completely controllable by a single UI toggle.
- **Dynamic 3D Visuals**: Built natively with transform properties mapping an immersive, slightly angled calendar card structure.
- **Fully Responsive**: Adapts seamlessly from a gorgeous wide sweeping Desktop panoramic layout down into a clean, vertically-stacked dashboard designed for mobile touch screens.
- **Real-Time Date Highlighting**: The calendar tracks system clocks to clearly illuminate the current date with subtle green tracking rings.

## Technologies Used 

- **Vite**
- **React (v18)**
- **Tailwind CSS**

## Getting Started 

Follow these instructions to get a copy of the project up and running smoothly on your local machine for development and testing.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone or Download the Repository**
2. **Navigate to the Project Directory**
   ```bash
   cd calendar
   ```
3. **Install Dependencies**
   Install all the packages listed in `package.json`:
   ```bash
   npm install
   ```
4. **Boot Up the Server**
   Start the powerful, blazing-fast Vite development server:
   ```bash
   npm run dev
   ```
5. **View the Application**
   Open your browser to the local Vite URL output by the previous command (typically `http://localhost:5173/`).

## Project Structure 

- `src/App.jsx`: Hosts Theme toggle state and the core Document Element classes required to handle React and Tailwind interactions flawlessly.
- `src/components/Calendar3D.jsx`: The true structural heart of the application containing all calculations for month parsing, matrix building, user selection states, and holiday cross-referencing logic.
- `src/index.css`: The main stylesheet loading the gorgeous `Gilroy` custom fonts and essential Tailwind directives.

## Usage Guide 

- **Themes**: Click the global toggle found gracefully floating at the far right corner to swap visual arrays.
- **Ranging Dates**: Click on any standard numbered date cell to establish a beginning timestamp. Move your cursor away to see the shadow-span preview of your array! Click a secondary grid matrix cell chronologically higher or lower to successfully log a specific duration to your side-panel details sheet.
