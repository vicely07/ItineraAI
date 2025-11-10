# ItineraAI Travel Planner

**ItineraAI** is a smart travel planner that leverages the power of the Google Gemini API to create detailed, personalized, day-by-day itineraries for any destination in the world. Users can generate a complete travel plan and then refine it through an interactive chat interface, with each day's route readily viewable on Google Maps.

## ✨ Key Features

- **🤖 AI-Powered Itinerary Generation**: Get a custom travel plan by simply providing a destination, trip duration, and personal preferences (e.g., cultural, adventurous, relaxing, budget-friendly).
- **🗺️ Detailed Daily Plans**: Each day is thoughtfully organized with a unique theme, a recommended mode of transport (walking, transit, or driving), and a logically sequenced list of stops.
- **🏛️ Rich Stop Information**: Every location comes with a wealth of information, including:
    - An engaging description and compelling reasons to visit.
    - Ideal visiting times and suggested stay durations.
    - An immersive "story" as if told by a personal tour guide.
    - Detailed paragraphs on its historical and cultural significance.
    - A high-quality representative image.
- **💬 Interactive Itinerary Editing**: Use the chat sidebar to make changes to your trip. Ask the AI to make a day more relaxed, add a specific type of restaurant, or replace an attraction.
- **📍 Google Maps Integration**: A "View Route on Google Maps" button for each day instantly opens a pre-configured route with all the stops, waypoints, and the recommended travel mode.
- **🔊 Immersive Voice Mode**: Toggle on the voice mode to listen to the engaging stories for each stop, turning your itinerary into a guided audio tour.
- **🎨 Responsive & Modern UI**: A clean, intuitive, and fully responsive interface built with React and Tailwind CSS, ensuring a great user experience on both desktop and mobile devices.
- **💡 Smart Suggestions**: The chat interface provides suggested prompts to help users easily refine their travel plans.

## 🚀 How It Works

The application follows a simple yet powerful workflow to generate and refine travel plans:

1.  **Initial Prompt**: The user fills out the main form on the welcome screen with their destination, trip length, and preferences.
2.  **API Request**: The `geminiService` constructs a detailed prompt, including a comprehensive system instruction and the user's input. It sends this to the Google Gemini API (`gemini-2.5-flash` model), requesting a response in a specific JSON format defined by a schema.
3.  **Display Itinerary**: The application receives the structured JSON, validates it, and dynamically renders the complete itinerary in a user-friendly layout with `DayCard` and `StopCard` components.
4.  **Refine and Edit**: The user can then interact with the `ChatSidebar`. When they send a message (e.g., "Add a museum to day 2"), the application sends their request along with the existing conversation context back to the Gemini API.
5.  **Update Itinerary**: The Gemini API processes the modification request and returns a brand new, fully updated itinerary in the same JSON format. The UI seamlessly updates to reflect the changes.

## 🛠️ Technology Stack

-   **Frontend**: [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **AI Model**: [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`)
-   **Core AI Library**: `@google/genai`

## ⚙️ Project Structure

The project is organized into a logical structure to separate concerns and enhance maintainability.

```
.
├── public/
│   └── vite.svg            # Favicon
├── src/
│   ├── components/         # Reusable React components
│   │   ├── ChatSidebar.tsx
│   │   ├── DayCard.tsx
│   │   ├── Header.tsx
│   │   ├── ItineraryDisplay.tsx
│   │   ├── ItineraryForm.tsx
│   │   └── ...and more
│   ├── services/
│   │   └── geminiService.ts  # Handles all communication with the Gemini API
│   ├── App.tsx             # Main application component, manages state
│   ├── constants.ts        # Stores the main system instruction prompt for the AI
│   ├── index.tsx           # Entry point for the React app
│   └── types.ts            # TypeScript type definitions (Itinerary, Day, Stop)
├── index.html              # Main HTML file
├── metadata.json           # Application metadata
└── README.md               # This file
```

## 🏃‍♀️ Getting Started

To run this project locally, you will need to set up your environment.

### Prerequisites

-   A modern web browser.
-   A Google Gemini API key.

### Installation & Running

1.  **Set up the API Key**: The application expects the Google Gemini API key to be available as an environment variable (`process.env.API_KEY`). Ensure this is configured in your deployment environment.
2.  **Open `index.html`**: Simply open the `index.html` file in your web browser. The necessary scripts and dependencies are loaded via an import map from a CDN.

You can now start generating your own amazing travel itineraries!
