
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  HeartPulse,
  Activity,
  Bone,
  Dumbbell,
  PersonStanding,
  Star,
  CheckCircle,
  CalendarDays,
  MoveRight,
  HandHeart
} from 'lucide-react';

import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import '../styles/Home.css';

const services = [
  {
    icon: Activity,
    title: 'Sports Physiotherapy',
    description: 'Recover from sports injuries and improve strength, mobility and performance.'
  },
  {
    icon: Bone,
    title: 'Orthopedic Rehabilitation',
    description: 'Personalized care for joint pain, fractures and musculoskeletal conditions.'
  },
  {
    icon: PersonStanding,
    title: 'Posture Correction',
    description: 'Improve posture and reduce discomfort caused by everyday habits.'
  },
  {
    icon: Dumbbell,
    title: 'Strength & Conditioning',
    description: 'Build strength, flexibility and endurance with guided exercise programs.'
  },
  {
    icon: HeartPulse,
    title: 'Pain Management',
    description: 'Treatment plans designed to help manage back, neck and muscle pain.'
  },
  {
    icon: HandHeart,
    title: 'Post-Surgery Rehabilitation',
    description: 'Support your recovery and help you regain confidence after surgery.'
  }
];

const experts = [
  {
    name: 'Dr. Sarah Johnson',
    role: 'Senior Physiotherapist',
    experience: '8+ Years Experience',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=85'
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Sports Rehabilitation Specialist',
    experience: '7+ Years Experience',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=85'
  },
  {
    name: 'Dr. Emily Davis',
    role: 'Orthopedic Physiotherapist',
    experience: '6+ Years Experience',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=85'
  }
];

const testimonials = [
  {
    name: 'Alex Morgan',
    treatment: 'Sports Injury Recovery',
    review: 'The treatment plan and guidance helped me work towards returning to my regular activities.',
    rating: 5
  },
  {
    name: 'Priya Sharma',
    treatment: 'Back Pain Management',
    review: 'The team explained each exercise clearly and made the rehabilitation process comfortable.',
    rating: 5
  },
  {
    name: 'James Wilson',
    treatment: 'Post-Surgery Rehabilitation',
    review: 'The sessions were well organized and helped me make steady progress in my recovery.',
    rating: 5
  }
];

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-tag">
              <HeartPulse size={17} />
              YOUR PARTNER IN BETTER MOVEMENT
            </span>

            <h1>
              Move Better.
              <span> Live Stronger.</span>
            </h1>

            <p className="hero-description">
              Personalized physiotherapy and rehabilitation
              care to help you recover, regain confidence
              and get back to the activities you love.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="primary-btn">
                Book an Appointment
                <ArrowRight size={18} />
              </Link>

              <Link to="/about" className="hero-secondary-btn">
                Discover Our Approach
              </Link>
            </div>

            <div className="hero-features">
              <div>
                <ShieldCheck size={20} />
                <span>Personalized Care</span>
              </div>
              <div>
                <Clock size={20} />
                <span>Flexible Sessions</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare professional providing patient care"
            />

            <div className="hero-image-card">
              <HeartPulse size={25} />
              <div>
                <strong>Care That Moves You</strong>
                <p>Supporting your recovery journey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW SECTION */}
      <section className="about-preview section">
        <div className="container about-preview-container">
          <div className="about-preview-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85"
              alt="Modern healthcare facility"
            />
          </div>

          <div className="about-preview-content">
            <span className="section-eyebrow">ABOUT PHYSIOCARE</span>
            <h2 className="section-title">
              Helping You Get Back to Living Your Best Life
            </h2>
            <p className="section-description">
              We focus on personalized rehabilitation and
              movement-based care. Our approach is designed
              around your goals, comfort and recovery journey.
            </p>

            <ul className="about-check-list">
              <li><CheckCircle size={18} /> Individualized treatment plans</li>
              <li><CheckCircle size={18} /> Guided rehabilitation exercises</li>
              <li><CheckCircle size={18} /> Support throughout your recovery</li>
            </ul>

            <Link to="/about" className="primary-btn">
              Learn More About Us <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR SERVICES"
            title="Care Designed Around Your Recovery"
            description="Explore our range of physiotherapy and rehabilitation services designed to support better movement and everyday wellbeing."
            align="center"
          />

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={index}>
                  <div className="service-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link to="/contact" className="service-link">
                    Explore Service <MoveRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TREATMENT APPROACH SECTION */}
      <section className="approach-section section">
        <div className="container approach-container">
          <div className="approach-content">
            <span className="section-eyebrow">OUR APPROACH</span>
            <h2 className="section-title">
              Your Recovery Journey, Step by Step
            </h2>
            <p className="section-description">
              We believe effective rehabilitation starts with
              understanding your needs and creating a clear
              path towards your personal recovery goals.
            </p>

            <div className="approach-steps">
              <div className="approach-step">
                <span>01</span>
                <div>
                  <h3>Understand Your Needs</h3>
                  <p>Discuss your concerns, symptoms and recovery goals.</p>
                </div>
              </div>

              <div className="approach-step">
                <span>02</span>
                <div>
                  <h3>Create Your Plan</h3>
                  <p>Develop a personalized treatment and exercise plan.</p>
                </div>
              </div>

              <div className="approach-step">
                <span>03</span>
                <div>
                  <h3>Track Your Progress</h3>
                  <p>Review your progress and adjust your care as needed.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="approach-image">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85"
              alt="Guided physiotherapy exercise"
            />
          </div>
        </div>
      </section>

      {/* EXPERTS SECTION */}
      <section className="experts-section section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR TEAM"
            title="Meet Our Care Team"
            description="Our experienced team of licensed physiotherapists is dedicated to guiding every stage of your recovery."
            align="center"
          />

          <div className="experts-grid">
            {experts.map((expert, index) => (
              <article className="expert-card" key={index}>
                <div className="expert-image">
                  <img src={expert.image} alt={expert.name} />
                </div>

                <div className="expert-info">
                  <h3>{expert.name}</h3>
                  <p>{expert.role}</p>
                  <span>{expert.experience}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section section">
        <div className="container">
          <SectionTitle
            eyebrow="PATIENT STORIES"
            title="Experiences That Inspire Us"
            description="Hear from patients who restored their strength, mobility, and confidence with PhysioCare."
            align="center"
          />

          <div className="testimonials-grid">
            {testimonials.map((item, index) => (
              <article className="testimonial-card" key={index}>
                <div className="testimonial-stars">
                  {Array.from({ length: item.rating }).map((_, starIndex) => (
                    <Star key={starIndex} size={17} fill="currentColor" />
                  ))}
                </div>

                <p className="testimonial-review">"{item.review}"</p>

                <div className="testimonial-person">
                  <div className="testimonial-avatar">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <span>{item.treatment}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES SECTION */}
      <section className="facilities-section section">
        <div className="container facilities-container">
          <div className="facilities-content">
            <span className="section-eyebrow">OUR FACILITIES</span>
            <h2 className="section-title">
              A Comfortable Space for Your Recovery
            </h2>
            <p className="section-description">
              A welcoming environment with dedicated spaces
              for assessment, guided exercises and rehabilitation.
            </p>

            <div className="facility-points">
              <p><CheckCircle size={19} /> Dedicated treatment spaces</p>
              <p><CheckCircle size={19} /> Exercise and rehabilitation area</p>
              <p><CheckCircle size={19} /> Patient-focused environment</p>
            </div>
          </div>

          <div className="facilities-image">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85"
              alt="Healthcare clinic interior"
            />
          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="appointment-cta">
        <div className="container appointment-content">
          <div>
            <span className="section-eyebrow">TAKE THE FIRST STEP</span>
            <h2>Ready to Start Your Recovery Journey?</h2>
            <p>
              Get in touch with our team to discuss your
              physiotherapy needs and appointment options.
            </p>
          </div>

          <Link to="/contact" className="appointment-btn">
            <CalendarDays size={19} />
            Book an Appointment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
    