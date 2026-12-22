'use client';

import { useRouter } from 'next/navigation';
import { Manrope } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  weight: '400',
});

export default function CTASection() {
  const router = useRouter();

  return (
    <section
      className="relative bg-cover bg-center py-20 text-white"
      style={{
        backgroundImage: `
          linear-gradient(to left, rgba(0,0,0,0) 0%, #FFFFFF 100%),
          linear-gradient(to right, white 15%, transparent 95%),
          url('/CTA.jpg')
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row items-start justify-between gap-8">
        {/* Left: Heading + Description + Button */}
        <div className="flex-1 lg:ml-[-100px] sm:ml-0 text-center sm:text-left">
          <h2
            className={`${manrope.className} text-4xl sm:text-5xl font-bold text-black leading-snug sm:leading-tight`}
          >
            Need a repair or upgrade?
          </h2>

          {/* Description */}
          <p className={` ${manrope.className} mt-4 sm:mt-6 text-[#514C4C] sm:text-[#0d0808] text-[15px] sm:text-base leading-relaxed max-w-xl mx-auto sm:mx-0`}>
            Jarrell Automotive Repair & Performance specializes in same-day auto
            services, repairs and maintenance, and HYPERformance upgrades. Give
            us a call at <a href="tel:+15306051200"><span className="text-black font-medium">(530) 605-1200</span></a> or book your appointment below!
          </p>

          {/* CTA Button */}
          <div className="mt-6 flex justify-center sm:justify-start">
            <button
              onClick={() => router.push('/appointment')}
              className="w-full sm:w-[200px] bg-black text-white px-4 py-4 font-semibold rounded transition hover:opacity-90"
              aria-label="Book now"
            >
              Book an Appointment
            </button>
          </div>
        </div>

        {/* Right column kept for spacing / future content */}
        <div className="flex-1 hidden lg:block" />
      </div>
    </section>
  );
}
