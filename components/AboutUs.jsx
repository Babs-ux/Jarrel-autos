'use client';

import React from 'react';
import Image from 'next/image';
import { Manrope, DM_Serif_Display } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500'],
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
});

export default function AboutUs() {
  const features = [
    { title: '100%', detail: 'Satisfaction Guaranteed' },
    { title: 'Same Day', detail: 'Service Available' },
    { title: 'Free', detail: 'Estimates & Diagnostics' },
  ];

  return (
    <section id="about" className="bg-white py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Heading + Text */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-16">
          <h2 className={`${dmSerif.className} text-5xl md:text-6xl text-black`}>
            About Us
          </h2>
          <p className={`${manrope.className} text-[#4A5565] text-sm sm:text-base md:text-md leading-relaxed md:max-w-xl`}>
            At Jarrell Automotive Repair & Maintenance, we believe great service starts 
            with precision, transparency, and speed. Our workshop is equipped to 
            handle everything from routine maintenance to complex repairs — and we 
            do it without the inflated costs of high-end dealerships.
          </p>
        </div>

        {/* Image Section with Fixed Border Radius */}
        <div className="relative w-full h-[500px] md:h-[650px] rounded-[20px] overflow-hidden shadow-2xl">
          <Image
            src="/about-us.jpg"
            alt="Jarrell Automotive Workshop"
            fill
            className="object-cover"
            priority
          />
          
          {/* Bottom Feature Cards Overlay */}
          <div className="absolute bottom-8 left-0 w-full px-2 md:px-6 flex flex-wrap gap-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex-1 min-w-[300px] bg-white/20 backdrop-blur-md border border-white/20 p-3 rounded-[6px] text-white"
              >
                <h3 className={`${manrope.className} text-xl font-medium mb-1`}>{feature.title}</h3>
                <p className="text-xs opacity-80 uppercase tracking-widest from-neutral-300">
                  {feature.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}