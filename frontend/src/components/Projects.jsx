import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      style={{
        minHeight: '100vh',
        background: '#000000',
        padding: '100px 7.6923%',
        position: 'relative'
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}
      >
        {/* Section Header */}
        <div style={{ marginBottom: '60px' }}>
          <h2
            style={{
              fontSize: '48px',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              marginBottom: '16px'
            }}
          >
            Featured Projects
          </h2>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 500,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.85)',
              maxWidth: '600px'
            }}
          >
            A collection of my recent work in 3D development, web design, and interactive experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '40px'
          }}
          className="projects-grid"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{
                background: '#121212',
                borderRadius: '0px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.4s ease-in-out',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                position: 'relative'
              }}
              className="project-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = '#00FFD1';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 255, 209, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Project Image */}
              <div
                style={{
                  width: '100%',
                  height: '280px',
                  overflow: 'hidden',
                  position: 'relative',
                  background: '#000000'
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease-in-out'
                  }}
                  className="project-image"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(0, 255, 209, 0.9)',
                    color: '#000000',
                    padding: '8px 16px',
                    fontSize: '14px',
                    fontWeight: 500,
                    borderRadius: '0px'
                  }}
                >
                  {project.year}
                </div>
              </div>

              {/* Project Content */}
              <div style={{ padding: '32px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px'
                  }}
                >
                  <h3
                    style={{
                      fontSize: '24px',
                      fontWeight: 600,
                      lineHeight: 1.3,
                      color: '#FFFFFF'
                    }}
                  >
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    size={24}
                    style={{
                      color: '#00FFD1',
                      transition: 'transform 0.3s ease'
                    }}
                    className="project-arrow"
                  />
                </div>

                <p
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: 1.5,
                    color: 'rgba(255, 255, 255, 0.85)',
                    marginBottom: '20px'
                  }}
                >
                  {project.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px'
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: '#00FFD1',
                        padding: '6px 12px',
                        fontSize: '14px',
                        fontWeight: 400,
                        borderRadius: '0px',
                        border: '1px solid rgba(0, 255, 209, 0.3)'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .project-card:hover .project-arrow {
          transform: translate(4px, -4px);
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;