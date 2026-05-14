# Blueprint for Vibe 2026 Weather App

## 1. Overview
This project is a simple, modern web-based weather application built without external frameworks. It fetches current weather data for a specified city using the OpenWeatherMap API and displays it to the user. The application emphasizes a clean, visually appealing, and responsive user interface.

## 2. Project Outline (Current State)

### 2.1. Style and Design
*   **Visual Aesthetic:** Dark theme with a blurred background image for a modern and sleek look.
*   **Layout:** Centered content container with a maximum width for readability on larger screens, responsive for smaller screens.
*   **Typography:** Uses a modern sans-serif font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`). Font sizes are adjusted for hierarchy (h1, h2, descriptions, temperature).
*   **Color Palette:** Primarily dark background (`#121212`) with white text (`#ffffff`). Interactive elements (button) use a vibrant blue (`#007bff`, `#0056b3` for hover). Input fields have subtle background colors (`rgba(255, 255, 255, 0.1)`).
*   **Interactivity:** Button hover effects (background color change, slight scale transform). Input focus styles (background color change, shadow glow).
*   **Components:**
    *   **Container:** `rgba(0, 0, 0, 0.6)` background, `15px` border-radius, `box-shadow` for depth, `backdrop-filter: blur(10px)` for a frosted glass effect.
    *   **Search Input:** `border-radius: 8px`, subtle background, `color: #ffffff`.
    *   **Search Button:** `border-radius: 8px`, solid blue background, `color: #ffffff`.
    *   **Weather Info Display:** Displays city name, description, temperature, and an icon.

### 2.2. Features
*   **Current Weather Display:** Shows city name, weather description, temperature (°C), and a weather-specific icon.
*   **City Search:** Users can input a city name and trigger a search to update the weather information.
*   **Default City:** On load, displays weather for a default city (currently 'London').
*   **Error Handling:** Alerts the user if a city is not found.
*   **Responsive Design:** Adapts layout for various screen sizes, specifically handling smaller screens by stacking search elements.

### 2.3. Technology Stack
*   **HTML:** `index.html` serves as the main structure.
*   **CSS:** `style.css` for all styling, utilizing modern CSS features (flexbox, `backdrop-filter`, responsive media queries).
*   **JavaScript:** `main.js` handles all application logic, including API calls, DOM manipulation, and event listeners. Uses `async/await` for asynchronous operations and the `fetch` API for network requests.

### 2.4. File Structure
*   `index.html`: Main HTML file.
*   `style.css`: Stylesheet for the application.
*   `main.js`: JavaScript logic.
*   `blueprint.md`: This blueprint file.
*   `.idx/dev.nix`: Environment configuration.
*   `.idx/mcp.json`: Firebase MCP configuration.

## 3. Plan for Current Change
*There are no new changes requested at this moment.* The previous request was to push the existing code to a GitHub repository, which has been completed.