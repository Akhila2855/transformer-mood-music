
import React from 'react';

interface MoodSliderProps {
  value: number;
  onChange: (val: number) => void;
  disabled: boolean;
}

const EMOJIS = ['😭', '😞', '😔', '😐', '😶', '🙂', '😊', '😄', '😁', '🤩'];

const MoodSlider: React.FC<MoodSliderProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="flex flex-col items-center w-full space-y-8">
      <div className="flex flex-col items-center">
        <span className="text-8xl mb-4 transition-transform duration-300 transform hover:scale-110">
          {EMOJIS[value - 1]}
        </span>
        <div className="text-xl font-semibold text-gray-700">
           Mood Level: {value} / 10
        </div>
        <p className="text-gray-500 text-sm mt-1">
          {value <= 4 ? "A bit low... Let's find some calm." : 
           value === 5 ? "Staying neutral. Finding balance." : 
           "Feeling good! Let's keep the energy up!"}
        </p>
      </div>
      
      <div className="w-full max-w-md px-4">
        <input
          type="range"
          min="1"
          max="10"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className={`w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
        <div className="flex justify-between mt-4 px-1 text-xs text-gray-400 font-medium">
          <span>Very Negative</span>
          <span>Neutral</span>
          <span>Very Positive</span>
        </div>
      </div>
    </div>
  );
};

export default MoodSlider;
