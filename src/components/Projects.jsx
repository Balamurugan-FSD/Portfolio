import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Responsive E-Commerce Product Engine',
      description: 'A high-performance e-commerce product catalog featuring real-time filtering, custom search & sort, and a state-managed cart — built with React Hooks, Bootstrap, and REST API integration for a seamless, mobile-first shopping experience.',
      tags: ['React', 'Bootstrap', 'REST API'],
      githubLink: 'https://github.com/Balamurugan-FSD/React-Project_e-commerce',
      liveLink: 'https://69ae65b2820617d15a6e89b5--chimerical-cocada-dbf205.netlify.app/'
    },
    {
      title: 'Work Experience - Pharma (Web and Mobile Application)',
      description: 'Tested a Pharma CRM/SFA app across web and mobile — covering functional, regression, and E2E scenarios — ensuring zero-defect releases through Agile sprints and Zoho-tracked defect management.',
      tags: [],
      githubLink: 'https://github.com',
      liveLink: 'https://example.com'
    }
  ];

  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      {/* Background glowing effects */}
      <div className="bg-glow" style={{ top: '20%', right: '-10%', background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, rgba(0,0,0,0) 70%)' }}></div>

      <div className="container">
        <h2 className="section-title">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        {/* Changed from grid-3 to grid-2 since there are only 2 projects now */}
        <div className="grid-2">
          {projects.map((project, idx) => (
            <div key={idx} className="glass project-card animate-fade-up" style={{ borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', animationDelay: `${idx * 150}ms` }}>
              {/* Image Placeholder with Gradient */}
              <div style={{ height: '200px', background: 'linear-gradient(135deg, rgba(236,72,153,0.2) 0%, rgba(168,85,247,0.2) 100%)', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                  <span style={{ fontSize: '3rem', fontWeight: 800 }}>{project.title.charAt(0)}</span>
                </div>
              </div>

              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1rem', flex: 1, lineHeight: 1.6 }}>{project.description}</p>

                {project.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '999px', color: 'var(--text-secondary)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: project.tags.length === 0 ? '1.5rem' : '0' }}>
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.5rem 1rem', flex: 1, justifyContent: 'center' }}>
                    <Github size={18} /> Code
                  </a>
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', flex: 1, justifyContent: 'center', background: 'var(--cyan-gradient)', boxShadow: 'none' }}>
                    <ExternalLink size={18} /> Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
  .project-card {
    transition: var(--transition-smooth);
    border: 1px solid rgba(255,255,255,0.05);
  }
  .project-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 40px rgba(168, 85, 247, 0.15);
    border-color: rgba(236,72,153,0.3);
  }
`}</style>
    </section>
  );
};

export default Projects;
