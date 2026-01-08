
import React from 'react';
import { MoodResponse } from '../types';

interface RecommendationCardProps {
  data: MoodResponse;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ data }) => {
  return (
    <div className="w-full space-y-8 animate-fadeIn">
      {/* Songs Section */}
      <section>
        <div className="flex items-center space-x-2 mb-4">
          <i className="fas fa-music text-indigo-600 text-xl"></i>
          <h2 className="text-2xl font-bold text-gray-800">Your Sonic Sanctuary</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
          {data.songs.map((song, idx) => (
            <a
              key={idx}
              href={song.spotify_search_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-panel p-6 rounded-2xl hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md border border-indigo-50 hover:border-indigo-200"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors">
                    <i className="fas fa-play text-indigo-600 group-hover:text-white ml-1"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">{song.title}</h3>
                  <p className="text-indigo-600 text-sm font-medium">{song.artist}</p>
                </div>
                <div className="mt-4 flex items-center text-xs text-gray-400 font-medium uppercase tracking-wider">
                  Listen on Spotify <i className="fab fa-spotify ml-2 text-green-500 text-sm"></i>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Activities Section */}
      <section>
        <div className="flex items-center space-x-2 mb-4">
          <i className="fas fa-sparkles text-amber-500 text-xl"></i>
          <h2 className="text-2xl font-bold text-gray-800">Mindful Movement</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
          {data.activities.map((act, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-amber-50">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                   <i className={`fas ${idx === 0 ? 'fa-leaf' : 'fa-heartbeat'} text-amber-600`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{act.activity}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm italic">"{act.reason}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default RecommendationCard;
