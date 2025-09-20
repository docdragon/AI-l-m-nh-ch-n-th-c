// FIX: Replaced placeholder content with the main application component.
// This component manages state, handles user input, and orchestrates the API call.
import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { ImageResultDisplay } from './components/ImageResultDisplay';
import { editImage } from './services/geminiService';
import { EditResult } from './types';
import { KeywordButtons } from './components/KeywordButtons';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [result, setResult] = useState<EditResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    setResult(null);
    setError(null);
  };

  const handlePromptChange = (value: string) => {
    setPrompt(value);
  };

  const handleKeywordClick = (keyword: string) => {
    setPrompt(prev => {
      if (!prev.trim()) return keyword;
      // Add a comma and space for better readability
      return `${prev.trim()}, ${keyword}`;
    });
  };

  const handleSubmit = async () => {
    if (!imageFile || !prompt) {
      setError('Please upload an image and provide a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const editResult = await editImage(imageFile, prompt);
      setResult(editResult);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center p-4 sm:p-8">
      <Header />
      <main className="w-full max-w-6xl mt-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-300">1. Upload your render</h2>
            <ImageUploader onImageUpload={handleImageUpload} />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-slate-300">2. Describe your edit</h2>
            <PromptInput value={prompt} onChange={handlePromptChange} />
            <KeywordButtons onKeywordClick={handleKeywordClick} />
          </div>
        </div>
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={!imageFile || !prompt || isLoading}
            className="px-8 py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-colors duration-300 shadow-lg disabled:shadow-none"
          >
            {isLoading ? 'Generating...' : 'Generate Photorealistic Image'}
          </button>
        </div>
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}
        <ImageResultDisplay result={result} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default App;