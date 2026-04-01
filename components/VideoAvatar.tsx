"use client";

import { useRef, useState } from "react";

export default function VideoAvatar() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.controls = true;
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.controls = false;
    }
  };

  return (
    <div className="flex-1 flex justify-center">
      <div
        className="w-64 h-64 rounded-full overflow-hidden border-2 border-dashed border-yellow-400 cursor-pointer hover:scale-105 transition"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <video
          ref={videoRef}
          src="/videos/pakhrin-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-all duration-500 ${
            isHovered ? "opacity-100 blur-0" : "opacity-60 blur-sm"
          }`}
        />
      </div>
    </div>
  );
}