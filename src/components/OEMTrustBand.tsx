import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Star, ShieldCheck, CheckCircle2, Wrench } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const OEMTrustBand: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const oemSuppliers = [
    { name: 'BREMBO', specialty: 'Braking Systems' },
    { name: 'BOSCH', specialty: 'Fuel & Sensors' },
    { name: 'DENSO', specialty: 'Ignition & Cooling' },
    { name: 'BILSTEIN', specialty: 'Suspension & Dampers' },
    { name: 'MAHLE', specialty: 'Filtration & Cooling' },
    { name: 'NGK', specialty: 'Spark Plugs' },
    { name: 'MANN-FILTER', specialty: 'OE Air & Oil Filters' },
    { name: 'AISIN', specialty: 'Pumps & Timing' }
  ];

  const reviews = [
    {
      name: 'David Miller',
      location: 'Austin, TX · US',
      car: '2021 Toyota Camry',
      quote: 'Entered my VIN and ordered front ceramic brake pads. Arrived in 2 days and bolted straight onto the calipers with zero squeal.'
    },
    {
      name: 'Liam Gallagher',
      location: 'Manchester · UK',
      car: '2020 BMW 3 Series',
      quote: 'Used my UK reg plate to grab the upgraded aluminum oil filter housing. Half the price of the main dealer and genuine Mahle quality.'
    },
    {
      name: 'Sarah Jenkins',
      location: 'Bristol · UK',
      car: '2019 VW Golf GTI',
      quote: 'Finally one clean website where I can buy parts for both our Golf and my husband’s Ford Ranger without digging through five sites.'
    }
  ];

  useGSAP(
    () => {
      gsap.from('.trust-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-white border-t border-carbon-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Authorized OEM Brand Strip */}
        <div className="trust-reveal">
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Trusted Parts Manufacturers
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-carbon-900 mt-1">
              Sourced Directly from Factory OEM & Tier-1 Suppliers
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {oemSuppliers.map(sup => (
              <div
                key={sup.name}
                className="p-3 rounded-xl bg-carbon-50 border border-carbon-200/80 text-center hover:border-carbon-300 transition-colors"
              >
                <div className="font-extrabold text-xs tracking-wider text-carbon-900">
                  {sup.name}
                </div>
                <div className="text-[10px] text-carbon-500 mt-0.5">{sup.specialty}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver & Garage Reviews */}
        <div className="trust-reveal pt-8 border-t border-carbon-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>4.9 / 5 Average Rating Across US & UK Drivers</span>
              </div>
              <h3 className="text-xl font-bold text-carbon-900 mt-1">
                Trusted by Everyday Drivers & Independent Workshops
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs text-carbon-600 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                Verified Purchase Fitment
              </span>
              <span className="flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-brand-600" />
                Trade & DIY Friendly
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((rev, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-carbon-50 border border-carbon-200 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500 mb-2.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-carbon-700 leading-relaxed">
                    "{rev.quote}"
                  </p>
                </div>
                <div className="pt-3 border-t border-carbon-200/80 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-carbon-900">{rev.name}</div>
                    <div className="text-[11px] text-carbon-500">{rev.location}</div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white border border-carbon-200 text-carbon-700">
                    {rev.car}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
