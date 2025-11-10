import React from 'react';
import { Day, Stop } from '../types';
import StopCard from './StopCard';

interface DayCardProps {
  day: Day;
  isVoiceModeOn: boolean;
  currentlySpeaking: string | null;
  handlePlaySpeech: (stopName: string, textToSpeak: string) => void;
  expandedTranscript: string | null;
  handleToggleTranscript: (stopName: string) => void;
}

const TravelModeIcon: React.FC<{ mode: Day['mode'] }> = ({ mode }) => {
    const iconClass = "w-5 h-5 mr-2 text-slate-500";
    if (mode === 'WALKING') {
        return <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} viewBox="0 0 24 24" fill="currentColor"><path d="M14.5,5.5a2,2,0,1,0-2,2A2,2,0,0,0,14.5,5.5Zm-1-3.44a3.5,3.5,0,1,1-3.5,3.5,3.5,3.5,0,0,1,3.5-3.5ZM9,14.75l-1.25.75L6.6,18.44l-1.35-4.05L2,13.5V11.75l3.5-1.5,1.5,4.5,1-2.25L9.5,9.5l-2-2L6,8.5,4.5,5.5,6,4l3.5,3.5,1,1,2,3.25,1.75-1.5,1.5,1.5Z"/></svg>
    }
    if (mode === 'TRANSIT') {
        return <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} viewBox="0 0 24 24" fill="currentColor"><path d="M18.2,1H5.8A2.8,2.8,0,0,0,3,3.8V17.2A2.8,2.8,0,0,0,5.8,20H12v2H10a1,1,0,0,0,0,2h4a1,1,0,0,0,0-2H12V20h6.2A2.8,2.8,0,0,0,21,17.2V3.8A2.8,2.8,0,0,0,18.2,1ZM5,12v5H19V12Zm14-2V5H5v5ZM7,14a1,1,0,1,1-1,1A1,1,0,0,1,7,14Zm10,0a1,1,0,1,1-1,1A1,1,0,0,1,17,14Z"/></svg>
    }
    return <svg xmlns="http://www.w3.org/2000/svg" className={iconClass} viewBox="0 0 24 24" fill="currentColor"><path d="M21.92,6.62a1,1,0,0,0-.85-.42H17V3a1,1,0,0,0-1-1H8A1,1,0,0,0,7,3V6.2H3a1,1,0,0,0-.85.42,1,1,0,0,0-.15.9l1.58,6.33a3,3,0,0,0,3,2.25H17.45a3,3,0,0,0,3-2.25l1.58-6.33A1,1,0,0,0,21.92,6.62ZM9,4h6V6.2H9Zm8.45,9.5A1,1,0,0,1,16.5,15H7.5a1,1,0,0,1-1-.84L5.15,8.2H18.85Z"/><circle cx="8.5" cy="11.5" r="1.5"/><circle cx="15.5" cy="11.5" r="1.5"/></svg>;
};


const DayCard: React.FC<DayCardProps> = ({ day, isVoiceModeOn, currentlySpeaking, handlePlaySpeech, expandedTranscript, handleToggleTranscript }) => {
    const generateMapsUrl = (stops: Stop[]): string => {
        if (stops.length === 0) return '#';
        if (stops.length === 1) {
            const { lat, lng } = stops[0];
            return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
        }

        const origin = stops[0];
        const destination = stops[stops.length - 1];
        const waypoints = stops.slice(1, -1);

        const baseUrl = 'https://www.google.com/maps/dir/?api=1';
        const originParam = `&origin=${origin.lat},${origin.lng}`;
        const destinationParam = `&destination=${destination.lat},${destination.lng}`;
        const waypointsParam = waypoints.length > 0 ? `&waypoints=${waypoints.map(stop => `${stop.lat},${stop.lng}`).join('|')}` : '';
        const travelMode = day.mode === "WALKING" ? "walking" : day.mode === "TRANSIT" ? "transit" : "driving"
        const travelModeParam = `&travelmode=${travelMode}`;

        return `${baseUrl}${originParam}${destinationParam}${waypointsParam}${travelModeParam}`;
    };

    const mapUrl = generateMapsUrl(day.stops);

  return (
    <section aria-labelledby={`day-${day.dayNumber}-heading`}>
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h3 id={`day-${day.dayNumber}-heading`} className="text-3xl font-bold text-slate-900">
              Day {day.dayNumber}: <span className="font-extrabold">{day.title}</span>
            </h3>
            <div className="flex items-center text-sm font-medium text-slate-600 mt-2">
              <TravelModeIcon mode={day.mode} />
              <span>Travel Mode: {day.mode.charAt(0) + day.mode.slice(1).toLowerCase()}</span>
            </div>
          </div>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors"
          >
            View Route on Google Maps
            <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 -mr-1 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
          </a>
        </div>
      </div>
      <div className="space-y-6">
        {day.stops.map((stop, index) => (
          <StopCard 
            key={index} 
            stop={stop} 
            stopNumber={index + 1}
            isVoiceModeOn={isVoiceModeOn}
            isPlaying={currentlySpeaking === stop.name}
            onToggleSpeech={() => handlePlaySpeech(stop.name, stop.story)}
            isTranscriptExpanded={expandedTranscript === stop.name}
            onToggleTranscript={() => handleToggleTranscript(stop.name)}
           />
        ))}
      </div>
    </section>
  );
};

export default DayCard;