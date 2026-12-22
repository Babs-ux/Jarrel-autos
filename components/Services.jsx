'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { DM_Serif_Display, Manrope } from 'next/font/google';

const dmSerif = DM_Serif_Display({ subsets: ['latin'], style: 'italic', weight: '400' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '600', '700'] });

export default function OurServices() {
  const services = [
    { name: 'General Repair & Maintenance', image: '/Performance.jpg', desc: 'Boost vehicle speed and handling.' },
    { name: 'Suspension & Steering', image: '/Alignment.jpg', desc: 'Correct wheel angles for better control.' },
    { name: 'Performance Upgrades', image: '/Tuning.jpg', desc: 'Optimize engine power and fuel efficiency.' },
    { name: 'Air Conditioning & Climate Control', image: '/Maintenance.jpg', desc: 'Routine checks to keep your car reliable.' },
    { name: 'Brake Service & Replacement', image: '/Repairs.jpg', desc: 'Ensure safe and responsive braking.' },
    { name: 'Engine Diagnostics & Repair', image: '/engine.jpg', desc: 'Customize your car to match your style.' },
  ];

  return (
    <section id="services" className="bg-white py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <h2 className={`${dmSerif.className} text-5xl md:text-6xl text-black md:w-1/2`}>
            Our Services
          </h2>
          <p className={`${manrope.className} text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed md:max-w-xl`}>
            We offer repair and maintenance solutions to keep your vehicle safe and reliable. 
            From oil changes to complex repairs, our skilled technicians deliver services with care.
          </p>
        </div>

        {/* Services Grid matching image_1800ea.jpg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
          {services.map((svc, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-xl group cursor-pointer shadow-md"
            >
              {/* Main Image */}
              <Image
                src={svc.image}
                alt={svc.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Dark Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

              {/* Static Label (Visible by default) */}
              <div className="absolute bottom-6 left-6 z-20 group-hover:opacity-0 transition-opacity duration-300">
                <span className={`${manrope.className} text-xl md:text-2xl font-bold text-white leading-tight block max-w-[200px]`}>
                  {svc.name}
                </span>
              </div>

              {/* Hover Reveal Content */}
              <div className="absolute inset-0 z-30 flex flex-col justify-end p-6 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="flex items-start justify-between mb-2">
                  <span className={`${manrope.className} text-xl md:text-2xl font-bold text-white leading-tight`}>
                    {svc.name}
                  </span>
                </div>
                <p className={`${manrope.className} text-white/90 text-sm md:text-base leading-relaxed`}>
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}