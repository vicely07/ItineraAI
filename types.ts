export interface Stop {
  name: string;
  description: string;
  whyVisit: string;
  idealTime: string;
  stayDuration: string;
  lat: number;
  lng: number;
  tips?: string;
  imageUrl: string;
  story: string;
  historicalSignificance: string;
  culturalSignificance: string;
}

export interface Day {
  dayNumber: number;
  title: string;
  mode: "WALKING" | "TRANSIT" | "DRIVING";
  stops: Stop[];
}

export interface Itinerary {
  destination: string;
  days: Day[];
}