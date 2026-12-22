'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, AlignJustify, Phone } from 'lucide-react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

const PHONE = { display: '(530) 605-1200', href: 'tel:+15306051200' };

const NAV_LINKS = [
  { label: 'Home', href: '/#hero', sectionId: 'hero' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Services', href: '/#services', sectionId: 'services' },
  { label: 'Reviews', href: '/#review', sectionId: 'review' },
  { label: 'Contact', href: '/Contact' },
];

export default function Navbar({ isAdminPage = false }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isInHero, setIsInHero] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return setIsInHero(false);

    const obs = new IntersectionObserver(
      ([entry]) => setIsInHero(entry.isIntersecting),
      { threshold: 0.45 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, [pathname]);

  const handleNavClick = (e, sectionId) => {
    setIsOpen(false);
    if (!sectionId) return;

    const el = document.getElementById(sectionId);
    if (pathname === '/' && el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    } else if (!el) {
      e.preventDefault();
      router.push(`/#${sectionId}`);
    }
  };

  const alt = !isInHero;
  const linkClass = `transition-colors duration-200 flex items-center gap-2 ${
    alt ? 'text-black hover:text-gray-400' : 'text-white/90 hover:text-black'
  }`;
  const ctaClass = `flex items-center justify-center px-4 py-2 gap-2 h-full transition-colors duration-500 rounded-sm ${
    alt
      ? 'bg-black/80 hover:bg-black text-white'
      : 'bg-white/50 hover:bg-white/85 text-white hover:text-black'
  }`;

  const renderLinks = (className) =>
    NAV_LINKS.map(({ label, href, sectionId }) => (
      <Link
        key={label}
        href={href}
        onClick={(e) => handleNavClick(e, sectionId)}
        className={className}
      >
        {label}
      </Link>
    ));

  return (
    <nav className="fixed top-0 left-0 w-full px-4 py-2.5 backdrop-blur-md bg-white/10 border-b border-white/20 shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-14">
        {/* Logo */}
        <button
          onClick={(e) =>
            isAdminPage ? router.push('/admin') : handleNavClick(e, 'hero')
          }
          className="flex items-center gap-2 bg-transparent border-0 p-0"
          aria-label="Home"
        >
          <Image
            src="/logo.png"
            alt="Jarell Logo"
            width={190}
            height={130}
            priority
            className={`h-11 w-auto object-contain transition-all duration-300 ${alt ? 'invert' : ''}`}
          />
          {isAdminPage && <span className="text-xs font-extralight">admin</span>}
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 justify-center flex-1 pt-1 ml-10">
          {renderLinks(linkClass)}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-6">
          <a href={PHONE.href} className={linkClass}>
            <Phone className="h-4 w-4" />
            <span className="text-sm font-medium">{PHONE.display}</span>
          </a>
          <div className="h-10">
            <a href={PHONE.href} className={ctaClass}>
              <span className="text-xs font-bold tracking-widest">BOOK AN APPOINTMENT</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                className={`p-2 rounded-md ${alt ? 'text-black' : 'text-white'}`}
                aria-label="Open navigation"
              >
                <AlignJustify className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="top" className="bg-[#767676]/90 backdrop-blur-md text-white h-auto px-6 py-8">
              <SheetHeader className="flex items-center justify-between mb-6">
                <SheetTitle>
                  <Image src="/logo.png" alt="Logo" width={120} height={36} className="object-contain" />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col items-center gap-6">
                {renderLinks('text-lg font-semibold')}
                <a href={PHONE.href} className="flex items-center gap-2 text-lg font-bold mt-4">
                  <Phone className="h-5 w-5" /> {PHONE.display}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}