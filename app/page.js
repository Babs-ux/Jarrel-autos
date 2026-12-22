'use client';

import React, { useState, useEffect } from 'react';

import Hero from "@/components/Hero";
import AboutUs from '@/components/AboutUs';
import Services from '@/components/Services';

import WhyChooseUs from '@/components/WhyChooseUs';
import Mission from '@/components/Mission';

import Review from '@/components/Review';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import FloatingAppointmentForm from '@/components/forms/FloatingAppointmentForm';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <main>
      
      <Hero onBook={() => setIsModalOpen(true)} />
      <AboutUs />
      <Services />
      <WhyChooseUs />
      <Mission />
      <Review />
      <CTASection onBook={() => setIsModalOpen(true)} />
      
      <Footer />
     
      <FloatingAppointmentForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
