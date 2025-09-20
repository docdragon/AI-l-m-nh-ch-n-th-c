// FIX: Replaced placeholder content with a component to display the image editing result.
// This component handles loading states and displays the generated image and text.
import React from 'react';
import { EditResult } from '../types';

interface ImageResultDisplayProps {
  result: EditResult | null;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-teal-400 mb-4"></div>
        <p className="text-slate-300 text-lg">AI is working its magic...</p>
        <p className="text-slate-400 text-sm mt-2">This can take a few moments. Please be patient.</p>
    </div>
);


export const ImageResultDisplay: React.FC<ImageResultDisplayProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full mt-8 p-8 bg-slate-800/50 border border-slate-700 rounded-lg flex justify-center items-center min-h-[300px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (!result) {
    return null; // Don't render anything if there's no result and it's not loading
  }

  return (
    <div className="w-full mt-8 p-4 sm:p-8 bg-slate-800 border border-slate-700 rounded-lg">
      <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-400">Your Photorealistic Image</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        <div className="md:col-span-3">
          <img src={result.imageUrl} alt="Generated result" className="w-full h-auto object-contain rounded-lg shadow-2xl" />
        </div>
        <div className="md:col-span-2 bg-slate-900/50 p-6 rounded-lg">
           <h3 className="text-lg font-semibold text-slate-200 mb-2">AI Commentary</h3>
           <p className="text-slate-300 whitespace-pre-wrap">{result.text || "The AI didn't provide any commentary for this image."}</p>
        </div>
      </div>
    </div>
  );
};
