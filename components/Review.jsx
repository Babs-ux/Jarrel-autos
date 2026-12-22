'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';

import { Manrope, } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500'],
});

export default function Review() {
  const reviews = [
    {
      text: 'Jarrel Autos saved me so much money compared to the dealership quote. They diagnosed my transmission issue quickly and fixed it for half the price. The team was professional, honest, and kept me updated throughout. I\'ll never go anywhere else!',
      name: 'Sarah Mitchell',
      occupation: 'Local Business Owner',
    },
    {
      text: 'Excellent service. Fast, professional, and precise. Basically everything I could have asked for from a Repair shop. They upgraded my suspension and now thoccupation rides like a dream. Highly recommend for anyone wanting performance and reliability.',
      name: 'Aisha',
      occupation: 'BMW M3 Comp. (2023)',
    },
    {
      text: 'I had a great experience with Jarrel Automotive! Really Awesome Customer Serive, They fixed my car quickly and the staff was super friendly. I felt like they really cared about getting my car back on the road. I will definitely be coming back for any future repairs.',
      name: 'Kadisi Mitee',
      occupation: 'BMW X3 M40i (2024)',
    },
    {
      text: 'Had a major engine failure in my Car; it stopped running suddenly. Jarrel’s team expertly diagnosed the issue quickly and replaced the engine. Now, it’s running perfectly, and I’m back on the road with confidence. Great service—highly recommend for their prompt and professional repair.',
      name: 'Babari D. Legbara',
      occupation: 'CADILLAC CT5-V BLACKWING (2025)',
    },
  ];

  const [index, setIndex] = useState(0);
  const item = reviews[index];

  const handlePrev = () => {
    if (index === 0) return;
    setIndex((i) => i - 1);
  };

  const handleNext = () => {
    if (index === reviews.length - 1) return;
    setIndex((i) => i + 1);
  };

  const leftDisabled = index === 0;
  const rightDisabled = index === reviews.length - 1;

  return (
    <section id="review" className="py-20 px-4 sm:px-6 bg-white overflow-hidden">
      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeInBlur {
          from { opacity: 0; transform: translateY(10px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-review {
          animation: fadeInBlur 0.5s ease-out forwards;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        
        {/* Header + Arrows */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-6 mb-12">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-black">
            Testimonials
          </h2>

          <div className="flex gap-4">
            <button
              onClick={handlePrev}
              disabled={leftDisabled}
              className={`p-3 sm:p-4 rounded-full transition-all duration-300 ${
                leftDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:scale-105 active:scale-95'
              }`}
            >
              <ArrowLeft className="h-6 w-6 sm:h-8 sm:w-8" />
            </button>

            <button
              onClick={handleNext}
              disabled={rightDisabled}
              className={`p-3 sm:p-4 rounded-full transition-all duration-300 ${
                rightDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-black text-white hover:scale-105 active:scale-95'
              }`}
            >
              <ArrowRight className="h-6 w-6 sm:h-8 sm:w-8" />
            </button>
          </div>
        </div>

        {/* Animated Content Wrapper */}
        <div key={index} className={`${manrope.className} animate-review`}>
          <div className="relative mb-8 min-h-[260px] sm:min-h-[200px]">
            <Quote className="h-8 w-8 sm:h-12 sm:w-12 text-gray-200 mb-6" fill="currentColor" />
            <blockquote className={`${manrope.className} text-[#364153] text-lg sm:text-xl md:text-4xl leading-relaxed font-medium italic`}>
              "{item.text}"
            </blockquote>
          </div>

          {/* Plain Divider Line */}
          <div className="h-[3px] bg-gray-200 w-full mb-8" />

          {/* Footer: User Info + Stars */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="text-lg sm:text-xl font-bold text-black">{item.name}</div>
              <div className="text-xs sm:text-sm uppercase tracking-widest text-gray-400 mt-1 font-semibold">{item.occupation}</div>
            </div>

            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
        </div>

        {/* Rectangle Step Indicators */}
        <div className="flex gap-2 mt-12">
          {reviews.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-12 transition-all duration-500 rounded-full ${
                i === index ? 'bg-black' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}