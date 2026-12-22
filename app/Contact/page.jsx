'use client';

import { useState } from 'react';
import { Manrope, DM_Serif_Display } from 'next/font/google';
import { CheckCircle2 } from 'lucide-react';

import CTASection from '../../components/CTASection';
import Footer from '../../components/Footer';
import { sendAppointmentEmail } from '@/app/actions/send-appointment';

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  style: 'italic',
  weight: '400',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const CONTACT_INFO = [
  <>300 Alsace Ave Bldg 1<br />Ste 400 Jarrell TX<br />76537</>,
  'USA',
  'Phone: 254-613-3151',
  'Email: haautomotiverepair@icloud.com',
  'Monday - Friday: 10:00am to 6:00pm',
];

const FORM_FIELDS = [
  { name: 'firstName', type: 'text', placeholder: 'First Name' },
  { name: 'lastName', type: 'text', placeholder: 'Last Name' },
  { name: 'email', type: 'email', placeholder: 'Email' },
  { name: 'phone', type: 'tel', placeholder: 'Phone' },
];

const inputClass = 'w-full p-3 bg-gray-200 rounded';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const result = await sendAppointmentEmail(formData);

      if (result.success) {
        setIsSuccess(true);
        form.reset();

        setTimeout(() => {
          setIsSuccess(false);
        }, 4000);
      } else {
        alert('Error: ' + result.error);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={manrope.className}>
      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-[650px] flex items-center justify-center bg-cover bg-center bg-[#000000B2]"
        style={{ backgroundImage: "url('/contact.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <h1 className={`${dmSerif.className} relative z-10 text-white text-6xl font-bold`}>
          Contact Us
        </h1>
      </section>

      {/* Get In Touch Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between gap-8">

          {/* Contact Info */}
          <div className="md:w-1/2 lg:ml-[50px] space-y-2">
            <h2 className={`${dmSerif.className} text-3xl font-bold mb-4`}>
              Get In Touch
            </h2>

            {CONTACT_INFO.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Contact Form */}
          <div className="md:w-1/2">
            {!isSuccess ? (
              <form
                onSubmit={handleContactSubmit}
                className="space-y-4 lg:mr-15"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FORM_FIELDS.map(({ name, type, placeholder }) => (
                    <input
                      key={name}
                      name={name}
                      type={type}
                      placeholder={placeholder}
                      required
                      className={inputClass}
                    />
                  ))}
                </div>

                <textarea
                  name="message"
                  required
                  placeholder="Message"
                  className={`${inputClass} h-32`}
                />

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-black text-white py-3 rounded font-bold disabled:bg-gray-400"
                >
                  {isSubmitting ? 'Sending Request...' : 'Book Now'}
                </button>
              </form>
            ) : (
              <div className="min-h-[300px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>

                <h2 className="text-3xl font-bold text-black mb-2">
                  Request Sent!
                </h2>

                <p className="text-gray-500">
                  We've received your request and will contact you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
