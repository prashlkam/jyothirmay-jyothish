# Jyothirmay Jyothish (Vedic Astrology Web App)

**Jyothirmay Jyothish** is a premium, immersive Vedic Astrology Web Application designed with a cosmic, dark-mode celestial aesthetic. It calculates precise sidereal planetary placements and integrates Google Gemini AI to provide personalized horoscopes, Panchang calendars, yearly forecasts, and comprehensive Jathak reports.

---

## 🌟 Key Features

1.  **Authentication & Profile Persistence**:
    *   Cosmic registration and login portal.
    *   Saves birth details locally to immediately initialize personalized charts on login.
    *   *Demo login*: `guest@jyothish.com` / `guest123`
2.  **Daily & Weekly Horoscopes**:
    *   Dynamic 2-paragraph astrological summary tailored to the user's Moon sign (Rashi) and active planetary transits.
3.  **Yearly Forecast (Varshaphal)**:
    *   Detailed yearly report highlighting key quarters, planetary node transits (Jupiter, Saturn, Rahu-Ketu), and specific remedies.
    *   Downloadable as a formatted 2-3 page PDF report.
4.  **Vedic Panchang Calendar**:
    *   Computes current parameters: Tithi (Lunar Day), Nakshatra (Lunar Mansion), Vara (Weekday), Yoga, and Karana.
    *   Calculates critical daily Muhurtha timings: Sunrise/Sunset, Rahu Kalam, Yamagandam, Gulika Kalam, and Abhijit Muhurtha.
    *   Downloadable as a single-page daily guidance sheet.
5.  **25-Page Maha Jathak Profile**:
    *   Assembles a comprehensive, structured astrological biography.
    *   Draws vector-drawn **D1 Rasi** and **D9 Navamsa** charts (supporting both **North Indian Diamond Grid** and **South Indian Square Grid** styles).
    *   Provides a full 120-year **Vimshottari Dasha** table.
    *   Recommends personalized gemstones, fasting days, and deity mantras.
    *   Downloadable as a beautifully styled 25-page A4 document.
6.  **Interactive AI Astro Chat**:
    *   Allows users to chat with *Jyothirmay AI* to query their placements, clarify predictions, or seek remedial guidance.
    *   Injects the user's calculated birth chart as context in the LLM's system prompt.

---

## 🛠️ Technical Architecture & Stack

*   **Frontend**: React (built with Vite)
*   **Aesthetics**: Glassmophic layouts, radial nebula gradients, and stardust micro-animations utilizing custom **Vanilla CSS** modules.
*   **Vector Charts**: SVG layouts dynamically calculated based on birth longitude coordinates.
*   **PDF Compiler**: `jsPDF` for client-side layout rendering, page margins, table grids, and page-by-page text wrapping.
*   **AI Core**: Google Gemini 1.5 Flash API (invoked via zero-dependency browser-friendly REST fetch calls).
*   **Calculations**: Client-side astronomical formulas correcting tropical planetary coordinates into sidereal coordinates (Lahiri Ayanamsa).

---

## 🚀 Getting Started

### Prerequisites
*   Node.js (v18+ recommended)
*   npm

### Installation
1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd Jyothirmay-Jyothish
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Configuration
By default, the application runs on a **high-quality local prediction engine** if no API key is supplied. To unlock fully customized generative AI predictions:
1.  Open the **Astro Settings** panel (gear icon at the top right of the dashboard).
2.  Input your **Google Gemini API Key** and click **Save Changes**.
3.  *Alternative*: Add `VITE_GEMINI_API_KEY=your_key_here` in a `.env` file in the root directory.

### Running the App
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173/`.

To build the application for production:
```bash
npm run build
```
