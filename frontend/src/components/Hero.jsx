import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/mock';
import { SplineScene } from './ui/splite';
import { Card } from './ui/card';
import { Spotlight } from './ui/spotlight';

const Hero = () => {
  const { personal } = portfolioData;

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen bg-black flex items-center pt-20 px-[7.6923%]"
    >
      <div className="max-w-[1400px] mx-auto w-full">
        <Card className="w-full min-h-[600px] bg-black/[0.96] relative overflow-hidden border-[rgba(255,255,255,0.1)]">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="#00FFD1"
          />

          <div className="flex h-full hero-layout">
            {/* Left content */}
            <div className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center">
              <div className="text-sm md:text-base font-medium text-[#00FFD1] mb-4 tracking-[0.1em] uppercase">
                {personal.title}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-6 leading-tight">
                {personal.name}
              </h1>

              <p className="mt-4 text-neutral-300 max-w-lg text-base md:text-lg mb-8">
                {personal.tagline}
              </p>

              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="bg-[#00FFD1] text-black border-none rounded-none px-6 py-3 text-base md:text-lg font-medium cursor-pointer transition-all duration-300 min-h-[56px] inline-flex items-center gap-3 hover:bg-[rgba(0,255,209,0.1)] hover:text-[#00FFD1] hover:scale-[1.02]"
                >
                  View My Work
                  <ArrowRight size={20} />
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-[rgba(255,255,255,0.1)] text-white border-none rounded-none px-6 py-3 text-base md:text-lg font-medium cursor-pointer transition-all duration-300 min-h-[56px] hover:bg-white hover:text-black hover:scale-[1.02]"
                >
                  Get In Touch
                </button>
              </div>
            </div>

            {/* Right 3D content */}
            <div className="flex-1 relative hero-spline">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full min-h-[500px]"
              />
            </div>
          </div>
        </Card>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-layout {
            flex-direction: column;
          }
          .hero-spline {
            min-height: 400px;
          }
        }

        @media (max-width: 768px) {
          .hero-spline {
            min-height: 300px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;