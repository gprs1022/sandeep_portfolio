import React from 'react';
import { CharacterGallery } from '../components/CharacterGallery';
import { InstagramFeed } from '../components/InstagramFeed';

export const CharactersPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#0a0908]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
            <span className="text-[10px] font-mono text-[#ff6b35] font-bold uppercase">
              CHARACTER ROSTER
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-title font-bold text-[#f4efe6]">
            CHARACTER <span className="text-gradient-saffron">DESIGN LAB</span>
          </h1>
          <p className="text-base sm:text-lg text-[#a89f91]">
            Detailed anatomical model sheets, facial viseme charts, and Indian cultural archetypes engineered for 2D animation.
          </p>
        </div>
      </div>

      <CharacterGallery />
      <InstagramFeed />
    </div>
  );
};
