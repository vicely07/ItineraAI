import React from 'react';
import { Stop } from '../types';

interface StopCardProps {
  stop: Stop;
  stopNumber: number;
  isVoiceModeOn: boolean;
  isPlaying: boolean;
  onToggleSpeech: () => void;
  isTranscriptExpanded: boolean;
  onToggleTranscript: () => void;
}

const PlayButton: React.FC<{ isPlaying: boolean; onClick: () => void }> = ({ isPlaying, onClick }) => (
    <button 
        onClick={onClick}
        className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white transition-colors ${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-sky-600 hover:bg-sky-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500`}
        aria-label={isPlaying ? `Stop story for ${name}` : `Play story for ${name}`}
    >
        {isPlaying ? (
            <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1zm4 0a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                Stop
            </>
        ) : (
            <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                Play Story
            </>
        )}
    </button>
);

const TranscriptButton: React.FC<{ isExpanded: boolean; onClick: () => void }> = ({ isExpanded, onClick }) => (
    <button
        onClick={onClick}
        className="ml-3 inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md shadow-sm text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        aria-expanded={isExpanded}
    >
        {isExpanded ? 'Hide' : 'Show'} Transcript
        <svg xmlns="http://www.w3.org/2000/svg" className={`ml-2 h-4 w-4 transform transition-transform ${isExpanded ? '-rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
    </button>
);


const StopCard: React.FC<StopCardProps> = ({ stop, stopNumber, isVoiceModeOn, isPlaying, onToggleSpeech, isTranscriptExpanded, onToggleTranscript }) => {
  return (
    <div className="border border-slate-200/80 rounded-2xl bg-white overflow-hidden shadow-lg transition-shadow hover:shadow-xl">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 flex flex-col items-center">
              <div className="w-9 h-9 bg-sky-500 text-white rounded-full flex items-center justify-center font-bold text-base">
                  {stopNumber}
              </div>
          </div>
          <div className="flex-grow">
            <h4 className="font-bold text-xl text-slate-900">{stop.name}</h4>
            <p className="text-slate-600 mt-1">{stop.description}</p>
            
            {isVoiceModeOn && (
                <div className="mt-4">
                    <PlayButton isPlaying={isPlaying} onClick={onToggleSpeech} />
                    <TranscriptButton isExpanded={isTranscriptExpanded} onClick={onToggleTranscript} />
                </div>
            )}

            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isTranscriptExpanded ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-sm text-slate-700 italic leading-relaxed">{stop.story}</p>
                </div>
            </div>
            
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200/80">
                  <p className="font-semibold text-slate-800 mb-1">Why Visit?</p>
                  <p className="text-slate-600">{stop.whyVisit}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200/80 grid grid-cols-2 gap-4">
                  <div>
                      <p className="font-semibold text-slate-800 flex items-center mb-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-sky-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                          Duration
                      </p>
                      <p className="text-slate-600">{stop.stayDuration}</p>
                  </div>
                   <div>
                      <p className="font-semibold text-slate-800 flex items-center mb-1">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 text-sky-500" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
                          Best Time
                      </p>
                      <p className="text-slate-600">{stop.idealTime}</p>
                  </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
                <div>
                    <h5 className="font-semibold text-slate-800 flex items-center mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-sky-500" viewBox="0 0 20 20" fill="currentColor"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
                        Historical Significance
                    </h5>
                    <p className="text-slate-600 text-sm leading-relaxed">{stop.historicalSignificance}</p>
                </div>
                <div>
                    <h5 className="font-semibold text-slate-800 flex items-center mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-sky-500" viewBox="0 0 20 20" fill="currentColor"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                        Cultural Significance
                    </h5>
                    <p className="text-slate-600 text-sm leading-relaxed">{stop.culturalSignificance}</p>
                </div>
            </div>

            {stop.tips && (
              <div className="mt-6 bg-sky-50/70 border-l-4 border-sky-400 p-4 rounded-r-lg">
                  <div className="flex">
                      <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-sky-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                      </div>
                      <div className="ml-3">
                          <p className="text-sm text-sky-900"><span className="font-bold">Pro Tip:</span> {stop.tips}</p>
                      </div>
                  </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StopCard;