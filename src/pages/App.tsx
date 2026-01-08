
import React, { useState, useEffect, useCallback } from 'react';
import { MoodState } from '../../types';
import { getRecommendations } from "../recommendations";
import MoodSlider from '../../components/MoodSlider';
import RecommendationCard from '../../components/RecommendationCard';

const App: React.FC = () => {
  const [state, setState] = useState<MoodState>({
    rating: 5,
    loading: false,
    data: null,
    error: null,
  });

 const handleFetchRecommendations = (rating: number) => {
  setState(prev => ({ ...prev, loading: true, error: null }));

  try {
    const result = getRecommendations(rating);
    setState(prev => ({
      ...prev,
      data: result,
      loading: false
    }));
  } catch (err) {
    console.error(err);
    setState(prev => ({
      ...prev,
      error: "Failed to generate recommendations.",
      loading: false
    }));
  }
};


  // Initial load
  useEffect(() => {
    handleFetchRecommendations(5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRatingChange = (newRating: number) => {
    setState(prev => ({ ...prev, rating: newRating }));
  };

  const handleSearch = () => {
    handleFetchRecommendations(state.rating);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
      <header className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
          Transformer Based <span className="text-indigo-600">Mood Adaptive</span> Music Generator
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Personalized rhythms and mindful routines by Akhila and Bhanu Sree.
        </p>
      </header>

      <main className="space-y-12">
        {/* Selector Section */}
        <section className="glass-panel p-10 rounded-3xl shadow-xl flex flex-col items-center space-y-10">
          <MoodSlider 
            value={state.rating} 
            onChange={handleRatingChange} 
            disabled={state.loading}
          />
          <button
            onClick={handleSearch}
            disabled={state.loading}
            className={`px-10 py-4 bg-indigo-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-indigo-700 transition-all transform hover:scale-105 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed`}
          >
            {state.loading ? (
              <span className="flex items-center">
                <i className="fas fa-circle-notch fa-spin mr-2"></i> Tuning in...
              </span>
            ) : (
              "Get Recommendations"
            )}
          </button>
        </section>

        {/* Content Section */}
        {state.error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center font-medium">
            <i className="fas fa-exclamation-circle mr-2"></i> {state.error}
          </div>
        )}

        {!state.loading && state.data && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <RecommendationCard data={state.data} />
          </div>
        )}

        {state.loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
             <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
             <p className="text-gray-400 animate-pulse font-medium">Curating your experience...</p>
          </div>
        )}
      </main>

      <footer className="mt-20 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
        <p className="font-medium text-gray-600">Transformer Based Mood Adaptive Music Generator</p>
        <p className="mt-1">by Akhila and Bhanu Sree</p>
      </footer>
    </div>
  );
};

export default App;
