'use client';

import dynamic from 'next/dynamic';
import Hero from '@/sections/Hero';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { Process } from '@/sections/Process';
import FeaturedWork from '@/sections/FeaturedWork';
import WhyFnmntls from '@/sections/WhyFnmntls';
import Testimonials from '@/sections/Testimonials';
import Team from '@/sections/Team';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

// Dynamic import for R3F to avoid SSR issues
const ZoomPortal = dynamic(() => import('@/sections/ZoomPortal'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: '100vh',
        background: '#0A0A0A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          border: '2px solid #222',
          borderTopColor: '#C0C0C0',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <FeaturedWork />
      <WhyFnmntls />
      <Testimonials />
      <Team />
      <ZoomPortal />
      <Contact />
      <Footer />
    </>
  );
}
