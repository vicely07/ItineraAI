
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Itinerary } from './types';
import { startItineraryChat, continueItineraryChat } from './services/geminiService';
import Header from './components/Header';
import ItineraryForm from './components/ItineraryForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import ChatSidebar from './components/ChatSidebar';
import WorldMap from './components/WorldMap';
import type { Chat } from '@google/genai';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [chatHistory, setChatHistory] = useState<{ role: 'user', text: string }[]>([]);
  const [sidebarWidth, setSidebarWidth] = useState(384); // Default width (e.g., w-96)
  const isResizingRef = useRef(false);

  const handleGenerateItinerary = useCallback(async (destination: string, duration: string, preferences: string) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setChatSession(null);
    setChatHistory([]); // Reset chat history
    try {
      const { itinerary: newItinerary, chat } = await startItineraryChat(destination, duration, preferences);
      setItinerary(newItinerary);
      setChatSession(chat);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleEditItinerary = useCallback(async (message: string) => {
    if (!chatSession || !message.trim()) return;

    setChatHistory(prev => [...prev, { role: 'user', text: message }]);
    setIsEditing(true);
    setError(null);
    try {
      const updatedItinerary = await continueItineraryChat(chatSession, message);
      setItinerary(updatedItinerary);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to edit the itinerary. Please try rephrasing your request.');
    } finally {
      setIsEditing(false);
    }
  }, [chatSession]);
  
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizingRef.current = true;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizingRef.current) return;
    const newWidth = window.innerWidth - e.clientX;
    // Set constraints for the sidebar width
    if (newWidth >= 320 && newWidth <= 640) {
      setSidebarWidth(newWidth);
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    isResizingRef.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  // Clean up event listeners on component unmount
  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);


  const isWelcomeScreen = !itinerary && !isLoading && !error;

  return (
    <div className="flex flex-col h-screen font-sans text-slate-800 bg-slate-50">
      <Header />
      {isWelcomeScreen ? (
        // Full-screen welcome view
        <main className="flex-1 relative flex items-center justify-center p-4 pt-16">
          <WorldMap />
          <div className="relative z-10 w-full max-w-2xl bg-slate-900/70 backdrop-blur-md p-8 md:p-10 rounded-2xl shadow-2xl shadow-sky-900/50 border border-slate-700">
            <h2 className="text-4xl md:text-5xl font-black text-white/90 mb-3 text-center tracking-tight">Your Next Adventure Awaits.</h2>
            <p className="text-slate-300 mb-8 text-center text-lg">Let AI be your guide to crafting the perfect, personalized journey.</p>
            <ItineraryForm onGenerate={handleGenerateItinerary} isLoading={isLoading} theme="dark" />
          </div>
        </main>
      ) : (
         // Standard view with itinerary, loader, or error
        <div className="flex flex-1 overflow-hidden pt-16">
           <div className="flex flex-1 min-w-0">
              <aside className="w-full md:w-[420px] lg:w-[480px] p-4 md:p-6 overflow-y-auto flex-shrink-0">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 sticky top-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Plan Your Adventure</h2>
                  <p className="text-slate-600 mb-6">Describe your ideal trip, and let our AI craft the perfect itinerary.</p>
                  <ItineraryForm onGenerate={handleGenerateItinerary} isLoading={isLoading} theme="light" />
                </div>
              </aside>
              <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                {isLoading && <Loader />}
                {error && <ErrorDisplay message={error} />}
                {itinerary && (
                  <ItineraryDisplay
                    itinerary={itinerary}
                  />
                )}
              </main>
           </div>
           {itinerary && (
             <>
                <div 
                    onMouseDown={handleMouseDown} 
                    className="w-2.5 cursor-col-resize bg-slate-100 flex-shrink-0 group flex items-center justify-center" 
                    aria-hidden="true"
                >
                    <div className="w-1 h-12 bg-slate-300 rounded-full group-hover:bg-sky-500 transition-colors"></div>
                </div>
                <div style={{ width: `${sidebarWidth}px` }} className="flex-shrink-0 h-full">
                    <ChatSidebar
                        history={chatHistory}
                        onSendMessage={handleEditItinerary}
                        isLoading={isEditing}
                    />
                </div>
             </>
           )}
        </div>
      )}
    </div>
  );
};

export default App;
