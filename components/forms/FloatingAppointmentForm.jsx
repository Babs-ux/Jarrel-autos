'use client';
import { useState } from 'react'; // Added useState
import { X, CheckCircle2 } from 'lucide-react'; // Added CheckCircle2 for success state
import { motion, AnimatePresence } from 'framer-motion';
import { sendAppointmentEmail } from '@/app/actions/send-appointment';
import { Manrope } from 'next/font/google';

const manrope = Manrope({
  subsets: ['latin'],
  weight: '400',
});

export default function AppointmentModal({ isOpen, onClose }) {
  // --- Logic State ---
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('COntact Form submitted.');
    
    setIsSubmitting(true);


    const formData = new FormData(e.target);
    const result = await sendAppointmentEmail(formData);

    if (result.success) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);
    } else {
      alert("Error: " + result.error);
    }
    setIsSubmitting(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          />

          {/* Sticky Modal Container */}
          <div className={`${manrope.className} fixed inset-0 z-[70] flex items-center justify-center pointer-events-none p-4`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-[600px] rounded-2xl shadow-2xl pointer-events-auto overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div key="form-content" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {/* Header */}
                    <div className="flex justify-between items-start p-8 pb-4">
                      <div>
                        <h2 className="text-3xl font-bold text-black">Book an Appointment</h2>
                        <p className="text-gray-500 mt-2">Schedule your appointment today for top-notch service!</p>
                      </div>
                      <button
                        onClick={onClose}
                        className="bg-black p-2 rounded-full hover:bg-gray-800 transition text-white"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-8 pt-2 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input name="name" required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                          <input name="email" required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                          <input name="phone" required type="tel" placeholder="(555) 123-4567" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle (Year, Make, Model) *</label>
                        <input name="vehicle" required type="text" placeholder="2020 Honda Accord" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Service Needed *</label>
                          <input name="service" required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date *</label>
                          <input name="date" required type="date" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition text-gray-500" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes (Optional)</label>
                        <textarea name="notes" rows={3} placeholder="Any specific concerns or details we should know?" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-black outline-none transition" />
                      </div>

                      <button 
                        disabled={isSubmitting} 
                        type="submit" 
                        className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition mt-4 disabled:bg-gray-400"
                      >
                        {isSubmitting ? 'Sending Request...' : 'Book Now'}
                      </button>
                      <p className="text-[10px] text-center text-gray-400 mt-2 px-8">
                        By submitting this form, you agree to be contacted by our team regarding your appointment.
                      </p>
                    </form>
                  </motion.div>
                ) : (
                  /* Success State Overlay */
                  <motion.div 
                    key="success-content" 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="p-20 flex flex-col items-center text-center"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-black mb-2">Request Sent!</h2>
                    <p className="text-gray-500">We've received your request and will contact you shortly to confirm your booking.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}