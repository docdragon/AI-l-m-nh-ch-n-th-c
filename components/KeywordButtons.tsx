import React from 'react';

interface KeywordButtonsProps {
  onKeywordClick: (keyword: string) => void;
}

const keywords = [
  'hyperrealistic',
  '8k resolution',
  'professional photograph',
  'cinematic lighting',
  'sharp details',
  'soft shadows',
  'remove CGI feel',
  'ultra realistic',
  'shot on DSLR',
];

export const KeywordButtons: React.FC<KeywordButtonsProps> = ({ onKeywordClick }) => {
  return (
    <div>
      <p className="text-sm text-slate-400 mb-2">Click to add keywords to your prompt:</p>
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <button
            key={keyword}
            onClick={() => onKeywordClick(keyword)}
            className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full hover:bg-teal-500 hover:text-white transition-colors duration-200"
            aria-label={`Add keyword: ${keyword}`}
          >
            + {keyword}
          </button>
        ))}
      </div>
    </div>
  );
};