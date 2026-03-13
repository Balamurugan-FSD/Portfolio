import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ position: 'relative', overflow: 'hidden', padding: '12rem 0 8rem 0' }}>
      {/* Background glowing effects */}
      <div className="bg-glow" style={{ top: '-10%', left: '-10%' }}></div>
      <div className="bg-glow" style={{ bottom: '-10%', right: '-10%', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(0,0,0,0) 70%)' }}></div>

      <div className="container grid-2">
        <div className="hero-content animate-fade-up" style={{ zIndex: 10 }}>
          <p style={{ color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase' }}>
            Hello World, I'm
          </p>
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
            Balamurugan<br />
            <span className="text-cyan-gradient">Frontend Developer</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '600px' }}>
            I build modern, interactive, and responsive web applications with a focus on stunning design and exceptional user experience.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary" style={{ animation: 'pulse-glow 3s infinite' }}>
              View My Work <ArrowRight size={20} />
            </a>
            {/* The resume file should be in the public folder */}
            <a href="/Balamurugan_Dev.pdf" download="Balamurugan_Dev.pdf" className="btn btn-resume">
              Download Resume <Download size={20} />
            </a>
          </div>
        </div>

        <div className="hero-visual animate-fade-up delay-200" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* A stunning abstract visual or personal photo frame */}
          <div className="glass" style={{ width: '350px', height: '450px', borderRadius: '24px', position: 'relative', animation: 'float 6s ease-in-out infinite', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <img src={profileImg} alt="Balamurugan" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }} className="glass">
              <div style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Available for work</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>React UI Specialist</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Media Query inside for absolute responsiveness */}
      <style>{`
  @media (max-width: 768px) {
    h1 { font-size: 3rem !important; }
    .hero-visual { display: none !important; }
  }
`}</style>
    </section>
  );
};

export default Hero;
