
import { useState } from 'react';

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

import '../styles/Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = trimmedPhone.replace(/\D/g, '');
  if (!/^[0-9+\-\s()]+$/.test(trimmedPhone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (!values.service) {
    errors.service = 'Please select an appointment or enquiry option.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: ''
      }));
    }

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  }

  return (
    <div className="contact-page">
      {/* CONTACT HERO */}
      <section className="contact-hero">
        <div className="container">
          <span className="section-eyebrow">CONTACT US</span>

          <h1>Let's Take the First Step Together</h1>

          <p>
            Have questions or want to book an appointment?
            Send us a message and our care team will get back to you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="section">
        <div className="container contact-layout">
          {/* CONTACT INFORMATION */}
          <div className="contact-information">
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h2>We'd Love to Hear From You</h2>

            <p className="contact-intro">
              Reach out to us for appointment enquiries, rehabilitation guidance,
              and clinic information.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <MapPin />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>12th Main Road, Indiranagar, Bengaluru, Karnataka 560038</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Phone />
              </div>

              <div>
                <h3>Phone Number</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Mail />
              </div>

              <div>
                <h3>Email Address</h3>
                <p>hello@physiocare.example</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <Clock />
              </div>

              <div>
                <h3>Working Hours</h3>
                <p>Monday – Saturday: 9:00 AM – 6:00 PM</p>
              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="contact-social">
              <h3>Follow Us</h3>

              <p>Connect with us on social media.</p>

              <div className="social-links">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  IG
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  f
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-card">
            <h2>Send Us a Message</h2>

            <p>
              Fill out the form below for appointment enquiries or general questions.
            </p>

            {submitted && (
              <div className="success-message" role="status">
                <CheckCircle size={20} />
                <span>
                  Thank you! Your appointment enquiry has been received. Our team will contact you shortly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={errors.name ? 'input-error' : ''}
                    required
                  />
                  {errors.name && (
                    <span id="name-error" className="field-error">
                      <AlertCircle size={14} /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={errors.email ? 'input-error' : ''}
                    required
                  />
                  {errors.email && (
                    <span id="email-error" className="field-error">
                      <AlertCircle size={14} /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={errors.phone ? 'input-error' : ''}
                    required
                  />
                  {errors.phone && (
                    <span id="phone-error" className="field-error">
                      <AlertCircle size={14} /> {errors.phone}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="service">Appointment / Enquiry Type *</label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    className={errors.service ? 'input-error' : ''}
                    required
                  >
                    <option value="">Choose an option</option>
                    <option value="Book Appointment - Sports Physiotherapy">
                      Book Appointment: Sports Physiotherapy
                    </option>
                    <option value="Book Appointment - Orthopedic Rehabilitation">
                      Book Appointment: Orthopedic Rehabilitation
                    </option>
                    <option value="Book Appointment - Posture Correction">
                      Book Appointment: Posture Correction
                    </option>
                    <option value="Book Appointment - Pain Management">
                      Book Appointment: Pain Management
                    </option>
                    <option value="Book Appointment - Post-Surgery Rehabilitation">
                      Book Appointment: Post-Surgery Rehabilitation
                    </option>
                    <option value="General Enquiry">
                      General Enquiry
                    </option>
                  </select>
                  {errors.service && (
                    <span id="service-error" className="field-error">
                      <AlertCircle size={14} /> {errors.service}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your symptoms, preferred schedule, or how we can help..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={errors.message ? 'input-error' : ''}
                  required
                />
                {errors.message && (
                  <span id="message-error" className="field-error">
                    <AlertCircle size={14} /> {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="primary-btn submit-btn"
              >
                Send Message <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
