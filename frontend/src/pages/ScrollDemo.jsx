import React from 'react';
import Header from '../components/Header';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ScrollDemo = () => {
  const navigate = useNavigate();

  return (
    <div style={{ background: '#000000', minHeight: '100vh' }}>
      <Header />
      
      {/* Back Button */}
      <div style={{ padding: '100px 7.6923% 20px' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '0px',
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#00FFD1';
            e.currentTarget.style.color = '#000000';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.color = '#FFFFFF';
          }}
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
      </div>

      {/* Scroll Animation Demo */}
      <div className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="mb-10">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6">
                Interactive Scroll
                <br />
                <span style={{ color: '#00FFD1' }}>Experience</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                Scroll down to see the 3D transformation effect in action
              </p>
            </div>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&q=80"
            alt="3D Nebula Interface"
            className="mx-auto rounded-2xl object-cover h-full w-full"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* Second Scroll Section */}
      <div className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Real-time Analytics
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Dashboard with smooth animations and data visualization
              </p>
            </div>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80"
            alt="Quantum Dashboard"
            className="mx-auto rounded-2xl object-cover h-full w-full"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* Third Scroll Section */}
      <div className="flex flex-col overflow-hidden mb-20">
        <ContainerScroll
          titleComponent={
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Futuristic Design
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Glassmorphism and 3D transforms for modern interfaces
              </p>
            </div>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1400&q=80"
            alt="Holographic UI"
            className="mx-auto rounded-2xl object-cover h-full w-full"
            draggable={false}
          />
        </ContainerScroll>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: '#000000',
          borderTop: '1px solid rgba(255, 255, 255, 0.25)',
          padding: '40px 7.6923%',
          textAlign: 'center'
        }}
      >
        <p style={{ fontSize: '16px', color: '#4D4D4D' }}>
          Scroll Animation Demo - Built with Framer Motion
        </p>
      </footer>
    </div>
  );
};

export default ScrollDemo;
