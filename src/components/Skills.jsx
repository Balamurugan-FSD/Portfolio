import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Core",
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3 / SCSS", level: 85 },
        { name: "JavaScript (ES6+)", level: 80 }
      ]
    },
    {
      title: "Libraries & Frameworks",
      skills: [
        { name: "React.js", level: 85 },
        { name: "React Router", level: 80 },
        { name: "Tailwind CSS", level: 75 }
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git / GitHub", level: 80 },
        { name: "Vite / Webpack", level: 70 },
        { name: "Responsive Design", level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(6, 182, 212, 0.03), transparent)' }}>
      <div className="container">
        <h2 className="section-title">
          Technical <span className="text-cyan-gradient">Skills</span>
        </h2>
        
        <div className="grid-3">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass skill-card animate-fade-up" style={{ padding: '2.5rem', borderRadius: '24px', animationDelay: `${idx * 150}ms` }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', textAlign: 'center' }}>
                {category.title}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{skill.level}%</span>
                    </div>
                    {/* Progress Bar Background */}
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
                      {/* Progress Bar Fill with dynamic gradient */}
                      <div 
                        style={{ 
                          width: `${skill.level}%`, 
                          height: '100%', 
                          background: 'var(--cyan-gradient)', 
                          borderRadius: '999px',
                          transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
<style>{`
  .skill-card {
    transition: var(--transition-smooth);
  }
  .skill-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 40px rgba(6, 182, 212, 0.1);
  }
`}</style>
    </section>
  );
};

export default Skills;
