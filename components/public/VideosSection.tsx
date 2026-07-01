'use client';
import { useState } from 'react';
import { Play, X } from 'lucide-react';
import { extractYouTubeId } from '@/lib/utils';

interface Video {
  id: number;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  youtube_url: string;
}

interface VideosSectionProps {
  videos: Video[];
}

export default function VideosSection({ videos }: VideosSectionProps) {
  const [playing, setPlaying] = useState<Video | null>(null);

  if (!videos.length) return null;

  function getThumbnail(video: Video): string {
    if (video.thumbnail_url) return video.thumbnail_url;
    if (video.youtube_url) {
      const id = extractYouTubeId(video.youtube_url);
      if (id) return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
    }
    return '';
  }

  return (
    <section id="videos" className="py-24 px-4 bg-[#141312]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Media</span>
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-4">
            Videolar
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map(video => {
            const thumb = getThumbnail(video);
            return (
              <div
                key={video.id}
                className="group relative rounded-2xl overflow-hidden border border-[#2d2926] hover:border-[#c9a84c]/30 cursor-pointer card-hover"
                onClick={() => setPlaying(video)}
              >
                <div className="relative h-52 bg-[#1a1918]">
                  {thumb && (
                    <img src={thumb} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="w-14 h-14 bg-[#c9a84c] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Play size={20} className="text-black ml-1" fill="black" />
                    </div>
                  </div>
                </div>
                <div className="p-4 glass">
                  <h3 className="font-semibold text-[#f5f0eb] mb-1 group-hover:text-[#c9a84c] transition-colors">
                    {video.title}
                  </h3>
                  {video.description && (
                    <p className="text-sm text-[#888680] line-clamp-2">{video.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {playing && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setPlaying(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            onClick={() => setPlaying(null)}
          >
            <X size={20} className="text-white" />
          </button>
          <div className="w-full max-w-4xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-white font-semibold text-lg mb-4 text-center">{playing.title}</h3>
            {playing.youtube_url ? (
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  className="absolute inset-0 w-full h-full rounded-xl"
                  src={`https://www.youtube.com/embed/${extractYouTubeId(playing.youtube_url)}?autoplay=1`}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : playing.video_url ? (
              <video src={playing.video_url} controls autoPlay className="w-full rounded-xl" />
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
