import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "Master of Computer Application (MCA)",
      institution: "Mepco Schlenk Engineering College",
      location: "Sivakasi, Tamil Nadu",
      year: "2022",
      score: "7.7 CGPA",
      desc: "Specialized in Computer Applications with a focus on software development and modern engineering practices."
    }
  ];

  return (
    <section id="education" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(168, 85, 247, 0.03), transparent)' }}>
      <div className="container">
        <h2 className="section-title">
          My <span className="text-gradient">Education</span>
        </h2>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {educationData.map((edu, idx) => (
            <div key={idx} className="glass animate-fade-up" style={{ padding: '3rem', borderRadius: '24px', position: 'relative', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '1rem', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '16px', color: '#a855f7' }}>
                  <GraduationCap size={40} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 700 }}>{edu.degree}</h3>
                    <span className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.9rem', fontWeight: 600, color: '#a855f7' }}>
                      {edu.score}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '1.25rem', color: 'white', marginBottom: '0.75rem', fontWeight: 600 }}>{edu.institution}</h4>
                  
                  <div style={{ display: 'flex', gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Calendar size={18} /> {edu.year}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={18} /> {edu.location}
                    </div>
                  </div>
                  
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>{edu.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
