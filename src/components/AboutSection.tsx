import React from 'react';
import { Shirt, Sparkles, Music, GraduationCap } from 'lucide-react';
import { Reveal } from './Reveal';

const specialties = [
  { icon: Shirt, title: 'Personal dresses', text: 'Dresses and everyday wear, fitted to you.' },
  { icon: Sparkles, title: 'Occasion wear', text: 'Outfits for weddings, parties and functions.' },
  { icon: Music, title: 'Dance outfits', text: 'Costumes for dance performances.' },
  { icon: GraduationCap, title: 'School uniforms', text: 'Neat uniforms made to size.' },
];

export const AboutSection: React.FC = () => (
  <section id="about" className="py-16 md:py-24 page-pattern-soft scroll-mt-16">
    <div className="max-w-6xl mx-auto px-5">
      <Reveal>
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-[#9B2C5A]">
            Established 1998
          </p>
          <h2 className="text-3xl sm:text-4xl text-[#1F1720]">Over two decades of tailoring</h2>
          <p className="mt-4 text-[#5E4F5A] leading-relaxed">
            S.P. Garment has been in this field since 1998. With wide experience in every kind of
            occasion, from personal dresses and function wear to dance outfits and school uniforms,
            we know how to get the fit and finish right.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {specialties.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.07}>
            <div className="card-lift h-full rounded-3xl border border-[#F1E2E7] bg-white/90 p-5 text-center">
              <span className="mx-auto w-11 h-11 rounded-full bg-[#F7E3E9] text-[#9B2C5A] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="mt-3 text-lg text-[#1F1720]">{title}</h3>
              <p className="mt-1.5 text-sm text-[#5E4F5A] leading-relaxed">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
