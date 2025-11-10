import { GoogleGenAI, Type, Chat } from "@google/genai";
import { Itinerary } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

const itinerarySchema = {
  type: Type.OBJECT,
  properties: {
    destination: {
      type: Type.STRING,
      description: "The primary destination city/country of the itinerary."
    },
    days: {
      type: Type.ARRAY,
      description: "An array of daily plans.",
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER, description: "The day number, starting from 1." },
          title: { type: Type.STRING, description: "A catchy theme or title for the day's activities." },
          mode: {
            type: Type.STRING,
            enum: ["WALKING", "TRANSIT", "DRIVING"],
            description: "The recommended mode of transport for the day."
          },
          stops: {
            type: Type.ARRAY,
            description: "An ordered list of places to visit on this day.",
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Name of the location or attraction." },
                description: { type: Type.STRING, description: "A brief, engaging description of the place." },
                whyVisit: { type: Type.STRING, description: "A compelling reason to visit this specific location." },
                idealTime: { type: Type.STRING, description: "The best time of day to visit (e.g., 'morning', 'afternoon', 'sunset')." },
                stayDuration: { type: Type.STRING, description: "Estimated time to spend at the location (e.g., '60-90 minutes')." },
                lat: { type: Type.NUMBER, description: "The latitude coordinate." },
                lng: { type: Type.NUMBER, description: "The longitude coordinate." },
                tips: { type: Type.STRING, description: "An optional helpful tip for the visitor." },
                imageUrl: { type: Type.STRING, description: "A publicly accessible URL for a high-quality, representative photo of the location." },
                story: { type: Type.STRING, description: "A short, engaging story or narration about the location, as if told by a tour guide." },
                historicalSignificance: { type: Type.STRING, description: "A detailed paragraph about the historical importance of the location." },
                culturalSignificance: { type: Type.STRING, description: "A detailed paragraph about the cultural relevance and significance of the location." },
              },
              required: ["name", "description", "whyVisit", "idealTime", "stayDuration", "lat", "lng", "imageUrl", "story", "historicalSignificance", "culturalSignificance"]
            }
          }
        },
        required: ["dayNumber", "title", "mode", "stops"]
      }
    }
  },
  required: ["destination", "days"]
};

const parseAndValidateItinerary = (jsonText: string): Itinerary => {
  const itineraryData: Itinerary = JSON.parse(jsonText);
  // Basic validation
  if (!itineraryData || !itineraryData.destination || !Array.isArray(itineraryData.days)) {
    throw new Error("Invalid itinerary format received from API.");
  }
  // Deeper validation for image URLs and stories
  for (const day of itineraryData.days) {
      if (!day.stops || !Array.isArray(day.stops)) {
          throw new Error("Invalid itinerary format: a day is missing its stops.");
      }
      for (const stop of day.stops) {
          if (typeof stop.imageUrl !== 'string' || !stop.imageUrl) {
              console.error("Validation failed for stop:", stop);
              throw new Error(`Invalid itinerary format: stop "${stop.name}" is missing a valid imageUrl.`);
          }
          if (typeof stop.story !== 'string' || !stop.story) {
              console.error("Validation failed for stop:", stop);
              throw new Error(`Invalid itinerary format: stop "${stop.name}" is missing a valid story.`);
          }
          if (typeof stop.historicalSignificance !== 'string' || !stop.historicalSignificance) {
              console.error("Validation failed for stop:", stop);
              throw new Error(`Invalid itinerary format: stop "${stop.name}" is missing valid historical significance.`);
          }
           if (typeof stop.culturalSignificance !== 'string' || !stop.culturalSignificance) {
              console.error("Validation failed for stop:", stop);
              throw new Error(`Invalid itinerary format: stop "${stop.name}" is missing valid cultural significance.`);
          }
      }
  }
  return itineraryData;
}

export const startItineraryChat = async (destination: string, duration: string, preferences: string): Promise<{ itinerary: Itinerary, chat: Chat }> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: itinerarySchema,
    }
  });

  const userPrompt = `
    Destination: ${destination}
    Trip Length: ${duration}
    Traveler Preferences: ${preferences || 'None specified, provide a general balanced itinerary.'}
  `;

  try {
    const response = await chat.sendMessage({ message: userPrompt });
    const jsonText = response.text.trim();
    const itineraryData = parseAndValidateItinerary(jsonText);
    return { itinerary: itineraryData, chat };
  } catch (error) {
    console.error("Error starting itinerary chat:", error);
    throw new Error("Failed to generate itinerary. The model may have returned an invalid format or an error occurred.");
  }
};

export const continueItineraryChat = async (chat: Chat, message: string): Promise<Itinerary> => {
    try {
        const editPrompt = `Based on our previous itinerary, please apply this change: "${message}". IMPORTANT: Respond with the complete, updated itinerary in the exact same JSON format as before, including all original and modified data.`;
        const response = await chat.sendMessage({ message: editPrompt });
        const jsonText = response.text.trim();
        return parseAndValidateItinerary(jsonText);
    } catch (error) {
        console.error("Error continuing itinerary chat:", error);
        throw new Error("Failed to edit itinerary. The model may have returned an invalid format or an error occurred.");
    }
};