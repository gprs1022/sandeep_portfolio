import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { EducatorSection } from '../components/EducatorSection';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#0a0908]">
      <AboutSection />
      <EducatorSection />
    </div>
  );
};
