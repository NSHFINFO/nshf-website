import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { contact, organization, workAreas } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo light />
          <p>
            Serving vulnerable individuals and communities throughout Nepal with compassion, dignity, and hope.
          </p>
          {contact.facebook || contact.instagram ? (
            <div className="social-links" aria-label="Social media links">
              {contact.facebook && <a href={contact.facebook} aria-label="Facebook"><Facebook size={19} /></a>}
              {contact.instagram && <a href={contact.instagram} aria-label="Instagram"><Instagram size={19} /></a>}
            </div>
          ) : (
            <small className="footer-placeholder">Official social links to be added</small>
          )}
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#story">Our Story</a></li>
            <li><a href="#work">Our Work</a></li>
            <li><a href="#get-involved">Get Involved</a></li>
            <li><a href="#founder">Founder's Message</a></li>
          </ul>
        </div>

        <div>
          <h3>Our Work</h3>
          <ul>
            {workAreas.slice(0, 6).map((item) => (
              <li key={item.title}><a href="#work">{item.title}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="contact-list">
            <li><MapPin size={17} /> <span>{contact.location}</span></li>
            <li><Mail size={17} /> <span>{contact.email || 'Official email to be added'}</span></li>
            <li><Phone size={17} /> <span>{contact.phone || 'Official phone to be added'}</span></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {organization.name}. All rights reserved.</p>
        <p>{organization.closingSlogan}</p>
      </div>
    </footer>
  );
}
