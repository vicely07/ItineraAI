import React, { useState, useEffect } from 'react';
import { Itinerary } from '../types';
import DayCard from './DayCard';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
}

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary }) => {
  const [isVoiceModeOn, setIsVoiceModeOn] = useState(false);
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);
  const [femaleVoice, setFemaleVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [expandedTranscript, setExpandedTranscript] = useState<string | null>(null);

  // Effect to find and set a female voice
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Find a suitable female voice
        const selectedVoice = 
          voices.find(voice => voice.lang === 'en-US' && voice.name.includes('Female')) ||
          voices.find(voice => voice.lang === 'en-US' && voice.name.includes('Google US English')) ||
          voices.find(voice => voice.lang === 'en-US' && voice.name.includes('Zira')) ||
          voices.find(voice => voice.lang.startsWith('en-') && voice.name.includes('Female')) ||
          voices.find(voice => voice.lang === 'en-US') ||
          null;
        setFemaleVoice(selectedVoice);
      }
    };
    
    loadVoices();
    // Voices may load asynchronously
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const handleToggleVoiceMode = () => {
    const newVoiceModeState = !isVoiceModeOn;
    setIsVoiceModeOn(newVoiceModeState);
    if (!newVoiceModeState) {
      // If turning off, stop any current speech and close transcript
      window.speechSynthesis.cancel();
      setCurrentlySpeaking(null);
      setExpandedTranscript(null);
    }
  };

  const handlePlaySpeech = (stopName: string, textToSpeak: string) => {
    if (!isVoiceModeOn) return;

    // If it's already speaking this stop, stop it (acting as a toggle)
    if (window.speechSynthesis.speaking && currentlySpeaking === stopName) {
      window.speechSynthesis.cancel();
      setCurrentlySpeaking(null);
    } else {
      // Stop any other speech and start the new one
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      if (femaleVoice) { // Use the selected female voice
        utterance.voice = femaleVoice;
      }
      utterance.onend = () => setCurrentlySpeaking(null); // Reset when done
      utterance.onerror = () => {
        console.error("Speech synthesis error");
        setCurrentlySpeaking(null); // Reset on error
      };
      setCurrentlySpeaking(stopName);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleToggleTranscript = (stopName: string) => {
    setExpandedTranscript(prev => (prev === stopName ? null : stopName));
  };


  return (
    <div>
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
                Your Itinerary for <span className="text-sky-600">{itinerary.destination}</span>
              </h2>
              <p className="text-lg text-slate-600">Here is your personalized travel plan. You can ask for changes in the panel on the left.</p>
            </div>
            <div className="flex items-center mt-4 sm:mt-0">
                <label htmlFor="voice-mode-toggle" className="flex items-center cursor-pointer">
                    <span className="mr-3 text-sm font-medium text-slate-700">Voice Mode</span>
                    <div className="relative">
                        <input type="checkbox" id="voice-mode-toggle" className="sr-only" checked={isVoiceModeOn} onChange={handleToggleVoiceMode} />
                        <div className="block bg-slate-300 w-12 h-7 rounded-full"></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${isVoiceModeOn ? 'translate-x-full bg-sky-500' : ''}`}></div>
                    </div>
                </label>
            </div>
        </div>
      </div>
      
      <div className="space-y-12">
        {itinerary.days.sort((a, b) => a.dayNumber - b.dayNumber).map((day) => (
          <DayCard 
            key={`${day.dayNumber}-${day.title}`} 
            day={day}
            isVoiceModeOn={isVoiceModeOn}
            currentlySpeaking={currentlySpeaking}
            handlePlaySpeech={handlePlaySpeech}
            expandedTranscript={expandedTranscript}
            handleToggleTranscript={handleToggleTranscript}
          />
        ))}
      </div>
    </div>
  );
};

export default ItineraryDisplay;