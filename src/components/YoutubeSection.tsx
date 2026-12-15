import React, { useState, useMemo } from 'react';
import { Play, ArrowUpRight, Video, Eye, Clock, Tv } from 'lucide-react';
import { YOUTUBE_VIDEOS, PERSONAL_INFO } from '../data/portfolioData';
import { YoutubeIcon } from './SocialIcons';
import { soundManager } from '../utils/audioEffects';
import { setCursorLabel, resetCursor } from './CustomCursor';

export const YoutubeSection: React.FC = () => {
  const [channelFilter, setChannelFilter] = useState<'All' | 'Scary Crow' | 'Toon Acharya'>('All');
  const [selectedId, setSelectedId] = useState<string>(YOUTUBE_VIDEOS[0].id);
  const [autoplay, setAutoplay] = useState(false);

  const filteredVideos = useMemo(() => {
    if (channelFilter === 'All') return YOUTUBE_VIDEOS;
    return YOUTUBE_VIDEOS.filter((v) => v.channel === channelFilter);
  }, [channelFilter]);

  const activeVideo =
    filteredVideos.find((v) => v.id === selectedId) || filteredVideos[0] || YOUTUBE_VIDEOS[0];

  const handleSelectVideo = (id: string) => {
    soundManager.playClick();
    setSelectedId(id);
    setAutoplay(true);
  };

  return (
    <section id="youtube-section" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0a0908] border-t border-[#f4efe6]/06 overflow-hidden">
      {/* Ambient Red/Orange YouTube Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-[#dc2626]/08 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181614] border border-[#f4efe6]/10 mb-4">
              <YoutubeIcon className="w-3.5 h-3.5 text-[#ff0000]" />
              <span className="text-[10px] font-mono text-[#f4efe6] font-bold">
                05 / YOUTUBE NETWORK • {PERSONAL_INFO.youtubeHandle} & {PERSONAL_INFO.scaryCrowHandle}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#f4efe6] tracking-tight">
              ANIMATING. <span className="text-gradient-saffron">SCARING.</span> TEACHING.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a89f91] max-w-2xl font-sans">
              Two active 2D animation channels — <strong className="text-[#f4efe6]">Scary Crow</strong> (464K+ views on Hindi horror stories) and <strong className="text-[#f4efe6]">Toon Acharya</strong> (113+ moral stories, breakdowns & Adobe Animate CC tutorials).
            </p>

            {/* Real Combined + Per-Channel Metrics */}
            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <span className="px-3 py-1.5 rounded-full bg-[#141210] border border-[#f4efe6]/10 text-xs font-mono text-[#f4efe6]">
                <strong className="text-[#10b981]">{PERSONAL_INFO.stats.totalViews}</strong> Combined Views
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#141210] border border-[#f4efe6]/10 text-xs font-mono text-[#f4efe6]">
                <strong className="text-[#ff6b35]">{PERSONAL_INFO.stats.scaryCrowViews}</strong> Scary Crow Views
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#141210] border border-[#f4efe6]/10 text-xs font-mono text-[#f4efe6]">
                <strong className="text-[#e5a93b]">{PERSONAL_INFO.stats.youtubeVideos}</strong> Toon Acharya Videos
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.scaryCrowYoutube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('SCARY CROW', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#181614] hover:bg-[#e11d48] text-[#f4efe6] border border-[#e11d48]/40 font-bold text-xs tracking-wider uppercase shadow-lg transition-all font-sans"
            >
              <YoutubeIcon className="w-4 h-4 text-[#e11d48] group-hover:text-white" />
              <span>SCARY CROW</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={PERSONAL_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              onMouseEnter={() => {
                soundManager.playHover();
                setCursorLabel('TOON ACHARYA', 'hover');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#ff0000] hover:bg-[#cc0000] text-white font-bold text-xs tracking-wider uppercase shadow-xl shadow-[#ff0000]/25 transition-all font-sans"
            >
              <YoutubeIcon className="w-4 h-4" />
              <span>TOON ACHARYA</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Channel Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['All', 'Scary Crow', 'Toon Acharya'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                soundManager.playClick();
                setChannelFilter(tab);
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                channelFilter === tab
                  ? 'bg-[#ff6b35] text-[#0a0908] shadow-lg shadow-[#ff6b35]/25'
                  : 'bg-[#141210] text-[#a89f91] hover:text-[#f4efe6] border border-[#f4efe6]/08'
              }`}
            >
              {tab === 'All'
                ? `ALL CHANNELS (${YOUTUBE_VIDEOS.length})`
                : tab === 'Scary Crow'
                ? '@ScaryCrow-v8v (464K+ Views)'
                : '@ToonAcharya (113+ Videos)'}
            </button>
          ))}
        </div>

        {/* Video Hub Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Embedded YouTube Player */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-[#121110] border border-[#f4efe6]/12 shadow-2xl">
              <iframe
                key={`${activeVideo.youtubeId}-${autoplay}`}
                src={`${activeVideo.embedUrl}${autoplay ? '&autoplay=1' : ''}`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            {/* Active Video Metadata Bar */}
            <div className="p-5 rounded-2xl bg-[#121110] border border-[#f4efe6]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border font-bold ${
                      activeVideo.channel === 'Scary Crow'
                        ? 'bg-[#e11d48]/20 text-[#fb7185] border-[#e11d48]/30'
                        : 'bg-[#ff6b35]/20 text-[#ff6b35] border-[#ff6b35]/30'
                    }`}
                  >
                    {activeVideo.channel}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#181614] text-[#f4efe6]">
                    {activeVideo.category}
                  </span>
                  <span className="flex items-center gap-1 text-[#e5a93b]">
                    <Eye className="w-3.5 h-3.5" /> {activeVideo.views}
                  </span>
                  <span className="flex items-center gap-1 text-[#a89f91]">
                    <Clock className="w-3.5 h-3.5" /> {activeVideo.duration}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-serif-title font-bold text-[#f4efe6]">
                  {activeVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a89f91] leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>

              <a
                href={activeVideo.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181614] hover:bg-[#ff0000] text-[#f4efe6] hover:text-white border border-[#f4efe6]/10 text-xs font-mono font-semibold flex-shrink-0 transition-all"
              >
                <Tv className="w-3.5 h-3.5" />
                <span>Open on YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Playlist Selector (16:9 object-contain thumbnails) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a89f91] font-bold">
                EMBEDDED PLAYLIST ({filteredVideos.length})
              </span>
              <span className="text-[10px] font-mono text-[#ff6b35]">CLICK TO PLAY</span>
            </div>

            <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
              {filteredVideos.map((video) => {
                const isSelected = activeVideo.id === video.id;
                return (
                  <button
                    key={video.id}
                    onClick={() => handleSelectVideo(video.id)}
                    onMouseEnter={() => soundManager.playHover()}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#181614] border-[#ff6b35]/60 shadow-lg'
                        : 'bg-[#121110] border-[#f4efe6]/06 hover:border-[#f4efe6]/15 hover:bg-[#141210]'
                    }`}
                  >
                    <div className="w-28 aspect-video rounded-lg overflow-hidden bg-[#0a0908] flex-shrink-0 relative border border-[#f4efe6]/10">
                      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-contain" />
                      <div className={`absolute inset-0 flex items-center justify-center ${isSelected ? 'bg-[#ff6b35]/25' : 'bg-black/25'}`}>
                        <Play className="w-4 h-4 text-white fill-current drop-shadow" />
                      </div>
                      <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/85 text-[9px] font-mono text-white">
                        {video.duration}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#a89f91] mb-1 gap-1">
                        <span className={video.channel === 'Scary Crow' ? 'text-[#fb7185] truncate' : 'text-[#ff6b35] truncate'}>
                          {video.channel}
                        </span>
                        <span className="text-[#e5a93b] flex-shrink-0">{video.views}</span>
                      </div>
                      <h4 className="text-xs font-bold text-[#f4efe6] line-clamp-2 leading-snug">
                        {video.title}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Channel info card */}
            <div className="p-4 rounded-2xl bg-[#141210] border border-[#f4efe6]/08 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ff0000]/15 flex items-center justify-center text-[#ff0000]">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#f4efe6]">Sandeep Singh Channels</div>
                  <div className="text-[11px] text-[#a89f91]">@ToonAcharya • @ScaryCrow-v8v</div>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.scaryCrowYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#ff6b35] hover:text-[#e5a93b] flex items-center gap-1"
              >
                Visit <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
