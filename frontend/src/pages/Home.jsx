import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import { Mail, MapPin, Github, Linkedin, Twitter } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Home = () => {
  const { personal, skills, social } = portfolioData;

  return (
    <div style={{ background: '#000000', minHeight: '100vh' }}>
      <Header />
      <Hero />

      {/* About Section */}
      <section
        id="about"
        style={{
          minHeight: '70vh',
          background: '#000000',
          padding: '100px 7.6923%',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center'
            }}
            className="about-grid"
          >
            <div>
              <h2
                style={{
                  fontSize: '48px',
                  fontWeight: 600,
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  marginBottom: '24px'
                }}
              >
                About Me
              </h2>
              <p
                style={{
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: 'rgba(255, 255, 255, 0.85)',
                  marginBottom: '20px'
                }}
              >
                {personal.bio}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={20} style={{ color: '#00FFD1' }} />
                  <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '16px' }}>
                    {personal.location}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Mail size={20} style={{ color: '#00FFD1' }} />
                  <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '16px' }}>
                    {personal.email}
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#121212',
                padding: '40px',
                borderRadius: '0px',
                border: '1px solid rgba(255, 255, 255, 0.25)'
              }}
            >
              <div
                style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#00FFD1',
                  marginBottom: '24px'
                }}
              >
                Status
              </div>
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#FFFFFF',
                  marginBottom: '32px'
                }}
              >
                {personal.availability}
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '0px',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#00FFD1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Github size={20} style={{ color: '#FFFFFF' }} />
                </a>
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '0px',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#00FFD1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Linkedin size={20} style={{ color: '#FFFFFF' }} />
                </a>
                <a
                  href={social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '0px',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#00FFD1';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Twitter size={20} style={{ color: '#FFFFFF' }} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .about-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      <Projects />

      {/* Skills Section */}
      <section
        id="skills"
        style={{
          minHeight: '70vh',
          background: '#000000',
          padding: '100px 7.6923%'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '48px',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              marginBottom: '60px'
            }}
          >
            Skills & Expertise
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px'
            }}
          >
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                style={{
                  background: '#121212',
                  padding: '32px',
                  borderRadius: '0px',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00FFD1';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#00FFD1',
                    marginBottom: '20px'
                  }}
                >
                  {skillGroup.category}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {skillGroup.items.map((skill, idx) => (
                    <div
                      key={idx}
                      style={{
                        fontSize: '16px',
                        fontWeight: 400,
                        color: 'rgba(255, 255, 255, 0.85)',
                        padding: '8px 0',
                        borderBottom:
                          idx < skillGroup.items.length - 1
                            ? '1px solid rgba(255, 255, 255, 0.1)'
                            : 'none'
                      }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        style={{
          minHeight: '70vh',
          background: '#000000',
          padding: '100px 7.6923%',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            width: '100%'
          }}
        >
          <h2
            style={{
              fontSize: '66px',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.62px',
              color: '#FFFFFF',
              marginBottom: '24px'
            }}
            className="contact-heading"
          >
            Let's Create Something Amazing
          </h2>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 500,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.85)',
              marginBottom: '40px'
            }}
          >
            Ready to bring your ideas to life? Let's collaborate and build something extraordinary together.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${personal.email}`}
              style={{
                background: '#00FFD1',
                color: '#000000',
                border: 'none',
                borderRadius: '0px',
                padding: '14px 32px',
                fontSize: '18px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                minHeight: '56px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                textDecoration: 'none'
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
              <Mail size={20} />
              Send Email
            </a>

            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '0px',
                padding: '14px 32px',
                fontSize: '18px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                minHeight: '56px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                textDecoration: 'none'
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
              <Linkedin size={20} />
              Connect on LinkedIn
            </a>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .contact-heading {
              font-size: 36px !important;
            }
          }
        `}</style>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: '#000000',
          borderTop: '1px solid rgba(255, 255, 255, 0.25)',
          padding: '40px 7.6923%',
          textAlign: 'center'
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <p
            style={{
              fontSize: '16px',
              fontWeight: 400,
              color: '#4D4D4D'
            }}
          >
            © 2024 {personal.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;