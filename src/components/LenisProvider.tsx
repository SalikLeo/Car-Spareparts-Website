import React from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface LenisProviderProps {
  children: React.ReactNode;
}

const ScrollTriggerSync: React.FC = () => {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
};

export const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
  return (
    <ReactLenis
      root
      autoRaf={true}
      options={{
        lerp: 0.085,
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
};
