import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full max-w-6xl mx-auto text-center">
      <div className="inline-block bg-slate-800 px-6 py-3 rounded-xl border border-slate-700">
        <h1 className="text-3xl sm:text-4xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-400">Render-to-Reality</span> AI Converter
        </h1>
      </div>
      <p className="mt-4 text-slate-400 text-lg">
        Transform your 3D renders into photorealistic images with just a few clicks.
      </p>
    </header>
  );
};