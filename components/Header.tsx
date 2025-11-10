import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 fixed top-0 w-full z-20">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v1.5a1.5 1.5 0 01-1.5 1.5h-5A1.5 1.5 0 015 14.5V13H4a2 2 0 00-2-2V8.418c.012-.13.028-.258.048-.385.058-.353.145-.686.284-1.006z" clipRule="evenodd" />
          </svg>
          <h1 className="text-2xl font-bold text-slate-900">
            Itinera<span className="text-sky-500">AI</span>
          </h1>
        </div>
        <p className="hidden md:block text-slate-600">Your Personal Travel Planner</p>
      </div>
    </header>
  );
};

export default Header;