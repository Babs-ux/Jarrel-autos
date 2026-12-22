'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Footer() {
  const router = useRouter();



  return (
    <footer data-bg="dark" className="bg-[#1A1A1A] text-white">
      <div className="max-w-7xl h-auto md:h-[400px] mx-auto px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* LEFT: Logo + custom text */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center">
              {/* replace with Image if you have a real logo file */}
              <h1 className="text-6xl font-bold text-white">J A R & P</h1>
            </div>

            <p className="text-[18px] leading-[25px] text-gray-300 max-w-sm">
              Jarrell Automotive Repair & Maintenance — Professional service. Honest pricing. Fast results. Your trusted auto care partner in Jarrell, TX.
            </p>

            <div className="text-xs text-gray-400 mt-6">© {new Date().getFullYear()} Jarrel Automotives. All Rights Reserved.</div>
          </div>

          {/* CENTER: Map (desktop) / full-width map on mobile above contact */}
          <div className="flex items-center justify-center">
            {/* Desktop: show map inside center column */}
            <div className="hidden md:block w-[520px] h-[300px] lg:mr-[-150px] bg-white/5 rounded overflow-hidden shadow-md">
              <iframe
                title="Jarrell Automotive map"
                src="https://www.google.com/maps?q=300+Alsace+Ave+Bldg+1+Ste+400+Jarrell+TX+76537&output=embed"
                className="w-full h-full border-0 filter grayscale contrast-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Mobile: show a smaller full-width map above contact information */}
            <div className="block md:hidden w-full h-44 rounded overflow-hidden mb-4">
              <iframe
                title="Jarrell Automotive map mobile"
                src="https://www.google.com/maps?q=300+Alsace+Ave+Bldg+1+Ste+400+Jarrell+TX+76537&output=embed"
                className="w-full h-full border-0 filter grayscale contrast-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT: Contact Info */}
          <div className="flex flex-col items-start md:items-start lg:ml-[150px] text-sm text-gray-300">
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>

            <div className="mb-3">
              <a href="tel:+1 254-613-3151" className="block text-gray-300 hover:text-white">Hector & Fernando <br /> 254-613-3151</a>
            </div>

            <address className="not-italic text-gray-300 mb-3">
              300 Alsace Ave Bldg 1<br />
              Ste 400 Jarrell TX<br />
              76537
            </address>

            <div className="mb-3">
              <a href="mailto:haautomotiverepair@icloud.com" className="text-gray-300 hover:text-white">haautomotiverepair@icloud.com</a>
            </div>

            <div className="text-gray-400">Monday – Friday: 10am to 6pm</div>
          </div>
        </div>  
      </div>
    </footer>
  );
}
