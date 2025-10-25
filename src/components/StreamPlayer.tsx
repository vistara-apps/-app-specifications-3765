import React, { useRef, useEffect } from 'react';
import { Play, Maximize2, Volume2 } from 'lucide-react';

interface StreamPlayerProps {
  streamUrl: string;
  isLive: boolean;
  title: string;
}

export function StreamPlayer({ streamUrl, isLive, title }: StreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [streamUrl]);

  return (
    <div className="relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden">
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        controls
        autoPlay
        muted
        poster="https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=800&q=80"
      >
        <source src={streamUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Live Indicator */}
      {isLive && (
        <div className="absolute top-4 left-4 flex items-center space-x-2 bg-live/90 text-white px-3 py-1 rounded-full text-sm font-medium">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse-live"></div>
          <span>LIVE</span>
        </div>
      )}

      {/* Title Overlay */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-surface-glass backdrop-blur-sm rounded-md p-3">
          <h3 className="text-text font-medium text-sm sm:text-base line-clamp-2">
            {title}
          </h3>
        </div>
      </div>

      {/* Custom Controls Overlay (optional) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200 bg-black/20">
        <div className="flex items-center space-x-4">
          <button className="p-3 bg-surface-glass backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
            <Play className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}