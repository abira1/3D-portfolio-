import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const isScrollDemoPage = location.pathname === '/scroll-demo';

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '80px',
        background: isScrolled ? 'rgba(0, 0, 0, 0.95)' : '#000000',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.25)' : '1px solid rgba(255, 255, 255, 0.1)',
        padding: '0 7.6923%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1000,
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease'
      }}
    >
      <div
        style={{
          fontSize: '24px',
          fontWeight: 600,
          color: '#00FFD1',
          cursor: 'pointer',
          letterSpacing: '-0.02em'
        }}
        onClick={() => scrollToSection('hero')}
      >
        AC.
      </div>

      {/* Desktop Navigation */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}
        className="desktop-nav"
      >
        {!isScrollDemoPage && ['About', 'Projects', 'Skills', 'Contact'].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item.toLowerCase())}
            style={{
              background: 'none',
              border: 'none',
              color: '#4D4D4D',
              fontSize: '18px',
              fontWeight: 400,
              cursor: 'pointer',
              transition: 'color 0.3s ease',
              padding: 0
            }}
            onMouseEnter={(e) => (e.target.style.color = '#FFFFFF')}
            onMouseLeave={(e) => (e.target.style.color = '#4D4D4D')}
          >
            {item}
          </button>
        ))}
        <button
          onClick={() => navigate(isScrollDemoPage ? '/' : '/scroll-demo')}
          style={{
            background: '#00FFD1',
            border: 'none',
            color: '#000000',
            fontSize: '16px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            padding: '8px 20px',
            borderRadius: '0px'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(0, 255, 209, 0.1)';
            e.target.style.color = '#00FFD1';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#00FFD1';
            e.target.style.color = '#000000';
          }}
        >
          {isScrollDemoPage ? 'Home' : 'Scroll Demo'}
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: '#FFFFFF',
          cursor: 'pointer',
          padding: 0
        }}
        className="mobile-menu-btn"
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            left: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.98)',
            backdropFilter: 'blur(10px)',
            padding: '32px 7.6923%',
            borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
            display: 'none'
          }}
          className="mobile-nav"
        >
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {!isScrollDemoPage && ['About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '20px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: '8px 0'
                }}
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => {
                navigate(isScrollDemoPage ? '/' : '/scroll-demo');
                setIsMobileMenuOpen(false);
              }}
              style={{
                background: '#00FFD1',
                border: 'none',
                color: '#000000',
                fontSize: '18px',
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
                padding: '12px 20px',
                borderRadius: '0px'
              }}
            >
              {isScrollDemoPage ? 'Home' : 'Scroll Demo'}
            </button>
          </nav>
        </div>
      )}

      <style>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-nav {
            display: none !important;
          }
        }
        
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-nav {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;