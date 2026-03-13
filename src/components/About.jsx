import React from 'react';
import { FileText, Code, Layout, Smartphone } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Layout className="text-cyan-500" size={32} />,
      title: 'UI/UX Implementation',
      desc: 'Translating design mockups into pixel-perfect responsive web pages.'
    },
    {
      icon: <Code className="text-purple-500" size={32} />,
      title: 'Clean Code',
      desc: 'Writing maintainable, robust, and scalable component architectures.'
    },
    {
      icon: <Smartphone className="text-pink-500" size={32} />,
      title: 'Responsive by Design',
      desc: 'Ensuring seamless user experiences across all device sizes.'
    }
  ];

  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="grid-2" style={{ alignItems: 'flex-start' }}>
          <div className="about-text animate-fade-up">
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>
              Passionate about building exceptional web experiences.
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: 1.8 }}>
              Frontend Developer with a strong foundation in React JS, JavaScript (ES6+), TypeScript, HTML5, and CSS3, complemented by 2+ years of professional experience in Quality Assurance. This unique background bridges design and functionality — enabling defect-aware development, rigorous testing practices, and a deep understanding of the full SDLC. Skilled in Agile methodologies and committed to writing clean, maintainable, and performant code.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: 1.8 }}>
              My background gives me a solid foundation in HTML, CSS, JavaScript, and modern frontend workflows. I am eager to bring my dedication and growing expertise to a forward-thinking team.
            </p>

            <a href="/Balamurugan_Dev.pdf" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <FileText size={20} /> Preview Resume
            </a>
          </div>

          <div className="about-features grid-2" style={{ gap: '1.5rem', gridTemplateColumns: 'minmax(0, 1fr)' }}>
            {features.map((feature, idx) => (
              <div key={idx} className="glass p-6 animate-fade-up" style={{ padding: '2rem', borderRadius: '16px', transition: 'var(--transition-smooth)', animationDelay: `${idx * 150}ms` }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ marginBottom: '1.25rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', display: 'inline-flex', borderRadius: '12px' }}>
                  {feature.icon}
                </div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem' }}>{feature.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Added simple styles for responsive grid */}
      <style>{`
  @media (max-width: 768px) {
    .about-features {
      grid-template-columns: 1fr !important;
    }
  }
`}</style>
    </section>
  );
};

export default About;
