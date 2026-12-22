'use client';

import { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { DM_Serif_Display } from 'next/font/google';

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  style: 'italic',
  weight: '400',
});

export default function Mission() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showIcon, setShowIcon] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;

    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }

    setShowIcon(true);
    setTimeout(() => {
      setShowIcon(false);
    }, 1500);
  };

  return (
    <section
      className="relative w-full h-screen overflow-hidden cursor-pointer"
      onClick={togglePlay}
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/mission.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="absolute inset-0 z-20 flex flex-col md:flex-row items-center justify-center px-6 lg:px-32 gap-16 md:gap-40 lg:gap-64">
        
        {/* Left Side: Heading */}
        <div className="flex-1 flex justify-center md:justify-end">
          <h2
            className={`${dmSerif.className} text-3xl sm:text-5xl md:text-4xl text-white text-center md:text-right max-w-xs md:max-w-sm leading-tight`}
          >
            What Drives Us
          </h2>
        </div>

        {/* Center: Play/Pause icon */}
        <div className="flex-shrink-0 pointer-events-none">
          <div
            className={`bg-white/20 backdrop-blur-sm w-20 h-20 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all shadow-2xl duration-700 border border-white/30 ${
              showIcon ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-8 w-8 md:h-14 md:w-14 text-white" fill="white" strokeWidth={1} />
            ) : (
              <Play className="h-8 w-8 md:h-14 md:w-14 text-white ml-2" fill="white" strokeWidth={1} />
            )}
          </div>
        </div>

        {/* Right Side: Mission statement */}
        <div className="flex-1 flex justify-center md:justify-start">
          <p className="text-white text-md md:text-[16.5px] md:mr-[-60px] leading-relaxed text-center md:text-left max-w-xs md:max-w-xl opacity-90">
            We’re here to make expert auto care accessible, efficient, and trustworthy.
            Every repair, upgrade, or maintenance service we deliver is guided by our
            commitment to quality and integrity — because your vehicle deserves nothing less.
          </p>
        </div>
      </div>
    </section>
  );
}