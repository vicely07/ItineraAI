import React, { useEffect, useRef } from 'react';
import ChatEditForm from './ChatEditForm';

interface ChatMessage {
  role: 'user';
  text: string;
}

interface ChatSidebarProps {
  history: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const AiThinkingBubble: React.FC = () => (
    <div className="flex justify-start">
        <div className="bg-slate-700 text-slate-300 rounded-lg rounded-bl-none py-3 px-4 max-w-xs break-words shadow-md inline-flex items-center space-x-2">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
    </div>
);


const ChatSidebar: React.FC<ChatSidebarProps> = ({ history, onSendMessage, isLoading }) => {
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom();
    }, [history, isLoading]);

    const suggestedPrompts = [
        "Make day 1 more relaxed.",
        "Add a good spot for photos.",
        "Find a local restaurant for dinner.",
        "Suggest some free activities.",
        "Replace a stop with a local market.",
        "Is there a good place for kids?",
        "Add a nice cafe for a break.",
        "I'm on a budget, can you adjust?",
    ];

  return (
    <aside className="w-full bg-slate-800 text-white flex flex-col h-full p-4 border-l border-slate-700">
        <h3 className="text-xl font-bold mb-4 px-2 text-slate-100 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-sky-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                <path d="M15 7v2a2 2 0 01-2 2H9.5a.5.5 0 000 1H13a3 3 0 003-3V7a1 1 0 10-2 0z" />
            </svg>
            Refine Itinerary
        </h3>
        <div className="flex-grow overflow-y-auto space-y-4 pr-2 mb-4">
            {history.map((msg, index) => (
                <div key={index} className="flex justify-end">
                    <div className="bg-sky-600 text-white rounded-lg rounded-br-none py-2 px-4 max-w-xs break-words shadow-md">
                        <p className="text-sm">{msg.text}</p>
                    </div>
                </div>
            ))}
            {isLoading && <AiThinkingBubble />}
            <div ref={messagesEndRef} />
        </div>
        
        <div className="mb-4">
            <p className="text-xs text-slate-400 mb-2 px-1">Need ideas? Try these:</p>
            <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map(prompt => (
                    <button
                        key={prompt}
                        onClick={() => onSendMessage(prompt)}
                        disabled={isLoading}
                        className="px-3 py-1 text-xs font-medium text-sky-300 bg-slate-700/50 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {prompt}
                    </button>
                ))}
            </div>
        </div>

        <div className="mt-auto">
            <ChatEditForm onSendMessage={onSendMessage} isLoading={isLoading} />
            <p className="text-xs text-slate-400 mt-2 px-1">e.g., "add a museum on day 2"</p>
        </div>
    </aside>
  );
};

export default ChatSidebar;