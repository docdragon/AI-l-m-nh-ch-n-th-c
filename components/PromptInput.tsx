
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => {
  return (
    <textarea
      id="prompt-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., 'add a futuristic helmet to the person' or 'change the background to a surreal landscape'"
      className="w-full h-32 p-3 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-teal-400 focus:outline-none transition-colors duration-300 resize-none placeholder-slate-500"
    />
  );
};
