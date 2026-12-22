'use client';

import React from 'react';
import { Settings, CheckCircle2, Trophy, Gauge, CircleCheck } from 'lucide-react';
import { DM_Serif_Display, Manrope } from 'next/font/google';

const dmSerif = DM_Serif_Display({ subsets: ['latin'], weight: '400' });
const manrope = Manrope({ subsets: ['latin'], weight: ['400', '600'] });

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'High-End Service, Lower Cost',
      desc: 'Enjoy premium automotive repair quality without paying dealership prices. We deliver exceptional workmanship and value in every job.',
      icon: <Settings className="h-6 w-6 text-gray-700" />,
      alignRight: false,
    },
    {
      title: 'Dealer Alternative',
      desc: 'Skip the long waits and inflated costs of the dealership. Our expert team offers the same high standards often faster and at a better rate.',
      icon: <CheckCircle2 className="h-6 w-6 text-gray-700" />,
      alignRight: true,
    },
    {
      title: 'Quality Guaranteed',
      desc: 'We know your time is valuable. Our efficient process ensures your vehicle is serviced quickly without compromising on quality.',
      icon: <Trophy className="h-6 w-6 text-gray-700" />,
      alignRight: false,
    },
    {
      title: 'Performance & Precision',
      desc: 'From everyday maintenance to complex repairs, we ensure your car runs at its best delivering reliability, safety, and peak performance.',
      icon: <Gauge className="h-6 w-6 text-gray-700" />,
      alignRight: true,
    },
  ];

  return (
    <section id="services" className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className={`${dmSerif.className} text-5xl md:text-6xl text-black mb-6`}>
            Why Choose Us
          </h2>
          <p className={`${manrope.className} text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed`}>
            Choose Jarrell Automotive for quality and trust. We use expert knowledge and 
            the latest technology for your car's best care.
          </p>
        </div>

        {/* Reasons List */}
        <div className="space-y-0">
          {reasons.map((item, i) => (
            <div 
              key={i} 
              className={`flex flex-col md:flex-row items-center justify-between py-16 border-b border-gray-100 last:border-0 gap-10 ${
                item.alignRight ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Icon & Title Group */}
              <div className="flex items-center gap-6 md:w-1/2">
                <div className="flex-shrink-0 w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className={`${dmSerif.className} text-3xl md:text-4xl text-black`}>
                  {item.title}
                </h3>
              </div>

              {/* Description Group */}
              <div className="md:w-5/12">
                <p className={`${manrope.className} text-gray-600 text-sm md:text-base leading-relaxed ${
                  item.alignRight ? 'text-left' : 'text-left'
                }`}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Badge Placeholder - Leave for your assignment */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-3 bg-gray-100 backdrop-blur-md border border-gray-200 px-4 py-2 rounded-full w-fit shadow-sm">
            <CircleCheck className="h-4 w-4 text-green-600" />
            
            <span className="text-gray-800 text-[10px] font-bold uppercase tracking-widest">
              5+ Years Experience <span className="mx-2 text-gray-300">•</span> 100% Satisfaction Guarantee
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}