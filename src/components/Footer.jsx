
import { Link } from 'react-router-dom';
import {
  Activity,
  MapPin,
  Phone,
  Mail,
  ArrowRight
} from 'lucide-react';

import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <Activity size={28} />
            <span>PhysioCare</span>
          </Link>

          <p>
            Helping you move better, feel stronger and live
            healthier through personalized physiotherapy
            and rehabilitation care.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>

          <p>
            <MapPin size={17} />
            <span>12th Main Road, Indiranagar, Bengaluru, Karnataka 560038</span>
          </p>

          <p>
            <Phone size={17} />
            <span>+91 98765 43210</span>
          </p>

          <p>
            <Mail size={17} />
            <span>hello@physiocare.example</span>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} PhysioCare.
            All rights reserved.
          </p>

          <Link to="/contact">
            Get in Touch <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
