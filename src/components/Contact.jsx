import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section" style={{ position: 'relative', background: 'linear-gradient(to top, rgba(168, 85, 247, 0.05), transparent)' }}>
      <div className="container">
        <h2 className="section-title">
          Get In <span className="text-gradient">Touch</span>
        </h2>

        <div className="grid-2" style={{ alignItems: 'flex-start' }}>
          <div className="contact-info animate-fade-up">
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 700 }}>
              Let's build something amazing together!
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem', lineHeight: 1.8 }}>
              I am highly motivated and open to opportunities where I can contribute my skills as a frontend developer, grow professionally, and create impactful digital experiences. Feel free to reach out to me!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(236,72,153,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ec4899' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Email</p>
                  <a href="mailto:balamurugan31101999@gmail.com" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.1rem' }}>balamurugan31101999@gmail.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(6,182,212,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06b6d4' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Phone</p>
                  <a href="tel:+917538813405" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.1rem' }}>+91 7538813405</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(168,85,247,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Location</p>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.1rem' }}>Chennai, Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form glass animate-fade-up delay-200" style={{ padding: '3rem', borderRadius: '24px' }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>Name</label>
                <input type="text" placeholder="John Doe" className="input-field shadow-focus" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>Email</label>
                <input type="email" placeholder="john@example.com" className="input-field shadow-focus" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>Message</label>
                <textarea rows="5" placeholder="Tell me about your project..." className="input-field shadow-focus"></textarea>
              </div>

              <button type="button" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Form Styles */}
      <style>{`
  .input-field {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--surface-border);
    padding: 1rem 1.25rem;
    border-radius: 12px;
    color: var(--text-primary);
    font-family: inherit;
    font-size: 1rem;
    transition: var(--transition-smooth);
    outline: none;
  }
  .input-field:focus {
    border-color: #a855f7;
    background: rgba(255, 255, 255, 0.05);
  }
  .shadow-focus:focus {
    box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.1);
  }
`}</style>
    </section>
  );
};

export default Contact;
