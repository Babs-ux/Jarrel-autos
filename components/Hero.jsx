'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { DM_Serif_Display } from 'next/font/google';

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  style: 'italic',
  weight: '400',
});

const SLIDE_IMAGES = [
  '/hero-bg.jpg',
  '/hero2.jpg',
  '/hero3.jpg',
  '/hero4.png',
  '/hero5.jpg',
  '/hero6.avif',
  '/heroXII.avif',
  '/hero8.jpg',
  '/hero9.jpg',
  '/hero10.avif',
];

const SLIDE_INTERVAL_MS = 6000;

export default function Hero({ onBook }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden ">
      {/* Crossfade Slideshow */}
      {SLIDE_IMAGES.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`Slide ${index + 1}`}
          fill
          priority={index === 0}
          className={`w-full aspect-[9/16] md:aspect-video object-cover object-[center_top] md:object-center transition-opacity duration-1000${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Hero Content */}
      <div className="absolute bottom-32 left-8 lg:left-14 z-20 max-w-2xl text-left">
        <div className="flex items-center gap-2 mb-6 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full w-fit">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-white text-xs font-medium uppercase tracking-wider">
            Same Day Service Available
          </span>
        </div>

        <h1 className={`${dmSerif.className} text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white`}>
          Expert Auto Care, <br />
          Without Premium Prices
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-xl font-light leading-relaxed text-white/90 max-w-lg">
          Premium automotive repair and maintenance in Jarrell, TX. The expertise
          of a dealer, without the dealer’s price tag.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={onBook}
            className="bg-white text-black px-10 py-4 rounded-md font-bold text-sm hover:bg-gray-200 transition-all duration-300"
          >
            Book Appointment
          </button>
          <a
            href="tel:+15306051200"
            className="bg-transparent border border-white/40 backdrop-blur-sm text-white px-10 py-4 rounded-md font-bold text-sm hover:bg-white/10 transition-all duration-300"
          >
            Call (530) 605-1200
          </a>
        </div>
      </div>
    </section>
  );
}