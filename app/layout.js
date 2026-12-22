import { Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400','500','600','700'],
});

export const metadata = {
  title: "Jarrell Automotive Repair & Performance",
  description: "Top-notch service in every appointment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.className}>
      <body>
        {/* Full-width app wrapper with vertical gap between top-level children */}
        <div className="w-full min-h-screen flex flex-col gap-5">
          {/* Navbar component */}
          <Navbar />


          {/* All other page content — each top-level child will get separated by gap-5 */}
          <main className="w-full">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
