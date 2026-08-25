import React from 'react';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { EducatorSection } from '../components/EducatorSection';
import { YoutubeSection } from '../components/YoutubeSection';

export const Process: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#0a0908]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10">
            <span className="text-[10px] font-mono text-[#ff6b35] font-bold uppercase">
              ANIMATION PIPELINE
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-title font-bold text-[#f4efe6]">
            STUDIO <span className="text-gradient-saffron">WORKFLOW</span>
          </h1>
          <p className="text-base sm:text-lg text-[#a89f91]">
            A transparent look at how Indian stories transform from initial notebook scribbles to final master 24fps composites.
          </p>
        </div>
      </div>

      <ProcessTimeline />
      <YoutubeSection />
      <EducatorSection />
    </div>
  );
};
