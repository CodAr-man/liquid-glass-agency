import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { cn } from '../lib/utils';

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  className?: string;
  desaturated?: boolean;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ 
  src, 
  poster, 
  className,
  desaturated = false 
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (src.endsWith('.m3u8')) {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
        video.play().catch(e => console.log("Autoplay blocked:", e));
      } else if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(e => console.log("Autoplay blocked:", e));
        });
      }
    } else {
      video.src = src;
      video.play().catch(e => console.log("Autoplay blocked:", e));
    }
  }, [src]);

  return (
    <div className={cn("absolute inset-0 z-0 overflow-hidden pointer-events-none", className)}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={poster}
        className={cn(
          "w-full h-full object-cover",
          desaturated && "saturate-0"
        )}
      />
      {/* Top Gradient Fade */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-10" />
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black to-transparent z-10" />
    </div>
  );
};
