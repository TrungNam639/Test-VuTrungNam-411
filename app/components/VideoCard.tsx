'use client';

import { useEffect, useRef, useState } from 'react';
import { VideoData } from '../data/MockVideos';

interface VideoCardProps {
  video: VideoData;
}

export default function VideoCard({ video }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const options = {
      root: null, 
      rootMargin: '0px',
      threshold: 0.6, 
    };

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().then(() => {
            setIsPlaying(true);
          }).catch((err) => {
            console.log("Auto-play bị chặn hoặc cần tương tác người dùng:", err);
          });
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);
    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  const handleVideoClick = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative w-full h-full max-w-[450px] aspect-[9/16] bg-black shadow-2xl md:rounded-xl overflow-hidden snap-start flex-shrink-0">
      
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full h-full object-cover cursor-pointer"
        loop
        playsInline
        muted
        onClick={handleVideoClick}
      />

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none transition-opacity">
          <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" className="w-16 h-16 opacity-85 scale-100 transition-transform">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      )}

      <div className="absolute right-4 bottom-20 flex flex-col gap-5 items-center z-10 text-white">
        
        <button 
          onClick={() => setIsLiked(!isLiked)} 
          className="flex flex-col items-center group active:scale-90 transition-transform"
        >
          <div className="p-3 rounded-full bg-black/40 backdrop-blur-sm group-hover:bg-black/60 transition-colors">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill={isLiked ? '#ef4444' : 'none'} 
              viewBox="0 0 24 24" 
              strokeWidth={1.5} 
              stroke={isLiked ? '#ef4444' : 'currentColor'} 
              className="w-6 h-6 transition-colors"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          </div>
          <span className="text-xs font-semibold mt-1 drop-shadow-md">
            {video.likesCount + (isLiked ? 1 : 0)}
          </span>
        </button>

        <button className="flex flex-col items-center group active:scale-90 transition-transform">
          <div className="p-3 rounded-full bg-black/40 backdrop-blur-sm group-hover:bg-black/60 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48L4.5 21l3.75-1.5c1.12.428 2.333.75 3.75.75Z" />
            </svg>
          </div>
          <span className="text-xs font-semibold mt-1 drop-shadow-md">{video.commentsCount}</span>
        </button>

        <button className="flex flex-col items-center group active:scale-90 transition-transform">
          <div className="p-3 rounded-full bg-black/40 backdrop-blur-sm group-hover:bg-black/60 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
            </svg>
          </div>
          <span className="text-xs font-semibold mt-1 drop-shadow-md">{video.sharesCount}</span>
        </button>

      </div>

      <div className="absolute left-4 bottom-4 right-20 text-white z-10 flex flex-col gap-1.5">
        <h3 className="font-bold text-base md:text-lg drop-shadow-md select-none">
          {video.authorName}
        </h3>
        <p className="text-sm text-gray-200 line-clamp-2 drop-shadow-sm leading-relaxed select-none">
          {video.description}
        </p>
      </div>

    </div>
  );
}