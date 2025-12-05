import React, { Suspense, lazy } from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/mock';

// Lazy load Spline
const Spline = lazy(() => import('@splinetool/react-spline'));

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
      style={{
        minHeight: '100vh',
        background: '#000000',
        display: 'flex',
        alignItems: 'center',
        padding: '80px 7.6923% 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '60px',
          position: 'relative',
          zIndex: 1
        }}
        className="hero-container"
      >
        {/* Left Content */}
        <div style={{ flex: 1 }} className="hero-content">
          <div
            style={{
              fontSize: '18px',
              fontWeight: 500,
              color: '#00FFD1',
              marginBottom: '16px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase'
            }}
          >
            {personal.title}
          </div>

          <h1
            style={{
              fontSize: '66px',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.62px',
              color: '#FFFFFF',
              marginBottom: '24px'
            }}
            className="hero-heading"
          >
            {personal.name}
          </h1>

          <p
            style={{
              fontSize: '20px',
              fontWeight: 500,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.85)',
              marginBottom: '40px',
              maxWidth: '600px'
            }}
          >
            {personal.tagline}
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => scrollToSection('projects')}
              style={{
                background: '#00FFD1',
                color: '#000000',
                border: 'none',
                borderRadius: '0px',
                padding: '14px 24px',
                fontSize: '18px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                minHeight: '56px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 255, 209, 0.1)';
                e.currentTarget.style.color = '#00FFD1';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#00FFD1';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              View My Work
              <ArrowRight size={20} />
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '0px',
                padding: '14px 24px',
                fontSize: '18px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                minHeight: '56px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Right 3D Spline */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          className="hero-spline"
        >
          <div
            style={{
              width: '700px',
              height: '700px',
              overflow: 'visible',
              position: 'relative'
            }}
            className="spline-container"
          >
            <Suspense
              fallback={
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#00FFD1',
                    fontSize: '18px'
                  }}
                >
                  Loading 3D...
                </div>
              }
            >
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </Suspense>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-container {
            flex-direction: column;
            text-align: center;
            padding: 40px 0;
          }
          .hero-content {
            align-items: center;
            display: flex;
            flex-direction: column;
          }
          .hero-heading {
            font-size: 48px !important;
          }
          .spline-container {
            width: 500px !important;
            height: 500px !important;
          }
        }
        
        @media (max-width: 768px) {
          .hero-heading {
            font-size: 36px !important;
          }
          .spline-container {
            width: 350px !important;
            height: 350px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;