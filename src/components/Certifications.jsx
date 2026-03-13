import React from 'react';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: "Frontend Development",
      provider: "Credo Systems",
      location: "Chennai",
      year: "2025",
      highlights: ["React JS", "JavaScript ES6+", "TypeScript", "Responsive Design"]
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">
          Professional <span className="text-cyan-gradient">Certifications</span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
          {certs.map((cert, idx) => (
            <div key={idx} className="glass animate-fade-up" style={{ padding: '2.5rem', borderRadius: '24px', transition: 'var(--transition-smooth)' }}
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '16px', color: '#06b6d4' }}>
                  <Award size={32} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{cert.title}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{cert.provider}, {cert.location} | {cert.year}</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cert.highlights.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle size={18} className="text-cyan-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
