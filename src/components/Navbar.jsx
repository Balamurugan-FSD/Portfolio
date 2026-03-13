import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'py-6 bg-transparent'}`} style={{ top: 0, left: 0 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <a href="#home" className="text-3xl font-bold" style={{ textDecoration: 'none', color: 'white' }}>
          <span className="text-gradient">Bala</span>murugan
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: '2.5rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '1.1rem', transition: 'var(--transition-smooth)' }} 
               onMouseOver={(e) => e.target.style.color = 'var(--text-primary)'}
               onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Toggle (hidden on desktop generally via CSS, here we use inline for simplicity but usually styled) */}
        <div className="mobile-toggle" style={{ display: 'none', cursor: 'pointer' }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
{/* Added simple styles for responsive nav hiding */}
<style>{`
  @media (max-width: 768px) {
    .desktop-nav { display: none !important; }
    .mobile-toggle { display: block !important; }
  }
  .mobile-menu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: var(--bg-color);
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
    border-bottom: 1px solid var(--surface-border);
  }
`}</style>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu glass animate-fade-up">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} style={{ textDecoration: 'none', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>
              {link.name}
            </a>
          ))}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{color: 'white'}}><Github /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{color: 'white'}}><Linkedin /></a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
