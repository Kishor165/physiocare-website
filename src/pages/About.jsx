
import {
  HeartPulse,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Activity,
  Bone,
  Dumbbell,
  Stethoscope,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import '../styles/About.css';

const treatments = [
  {
    icon: Activity,
    title: 'Sports Physiotherapy',
    description: 'Rehabilitation support for sports-related injuries, mobility and strength.'
  },
  {
    icon: Bone,
    title: 'Orthopedic Rehabilitation',
    description: 'Support for joint, muscle and bone-related movement difficulties.'
  },
  {
    icon: Dumbbell,
    title: 'Strength and Conditioning',
    description: 'Guided exercises to improve strength, flexibility and physical function.'
  },
  {
    icon: HeartPulse,
    title: 'Pain Management',
    description: 'Personalized approaches to help manage common muscle and joint pain.'
  }
];

const methods = [
  'Initial assessment and movement evaluation',
  'Personalized exercise and rehabilitation plans',
  'Mobility and flexibility exercises',
  'Strength and functional movement training',
  'Regular progress reviews and guidance'
];

const professionals = [
  {
    name: 'Dr. Sarah Johnson',
    qualification: 'MPT, Orthopedic Physiotherapy',
    role: 'Senior Physiotherapist'
  },
  {
    name: 'Dr. Michael Chen',
    qualification: 'MPT, Sports Rehabilitation',
    role: 'Sports Rehabilitation Specialist'
  },
  {
    name: 'Dr. Emily Davis',
    qualification: 'BPT, Musculoskeletal Physiotherapy',
    role: 'Physiotherapist'
  }
];

function About() {
  return (
    <div className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="container">
          <span className="section-eyebrow">ABOUT PHYSIOCARE</span>
          <h1>Helping You Move Better and Live Stronger</h1>
          <p>
            Personalized physiotherapy and rehabilitation
            care designed around individual recovery goals.
          </p>
          <Link to="/contact" className="primary-btn">
            Talk to Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section">
        <div className="container about-story">
          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85"
              alt="Physiotherapy and patient care"
            />
          </div>

          <div className="about-story-content">
            <span className="section-eyebrow">OUR STORY</span>
            <h2 className="section-title">
              Care That Focuses on Your Recovery
            </h2>
            <p>
              PhysioCare is a dedicated physiotherapy and rehabilitation
              center focused on making evidence-based recovery approachable
              and patient-centered.
            </p>
            <p>
              We believe that understanding individual needs,
              setting clear goals and following guided
              rehabilitation methods are important parts
              of a positive recovery experience.
            </p>

            <div className="about-stat-grid">
              <div>
                <strong>Personalized</strong>
                <span>Care approach</span>
              </div>
              <div>
                <strong>Patient First</strong>
                <span>Guiding principle</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-section section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR PURPOSE"
            title="What Guides Our Care"
            description="Our purpose and vision shape the patient experience we provide every day."
            align="center"
          />

          <div className="mission-grid">
            <article className="mission-card">
              <div className="about-icon"><Target size={30} /></div>
              <h3>Our Mission</h3>
              <p>
                To deliver accessible, individualized physiotherapy care
                and empower every patient with clear guidance throughout
                their rehabilitation journey.
              </p>
            </article>

            <article className="mission-card">
              <div className="about-icon"><Eye size={30} /></div>
              <h3>Our Vision</h3>
              <p>
                To create a welcoming rehabilitation experience
                that encourages better movement, confidence
                and everyday wellbeing.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* EXPERIENCE AND EXPERTISE */}
      <section className="section experience-section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR EXPERTISE"
            title="A Thoughtful Approach to Physiotherapy"
            description="Our clinic combines clinical assessment with a multidisciplinary approach to rehabilitation and movement care."
            align="center"
          />

          <div className="experience-grid">
            <div className="experience-card">
              <Activity size={32} />
              <h3>Movement Assessment</h3>
              <p>Understanding mobility, movement patterns and individual needs.</p>
            </div>

            <div className="experience-card">
              <HeartPulse size={32} />
              <h3>Personalized Care</h3>
              <p>Planning rehabilitation around individual goals and progress.</p>
            </div>

            <div className="experience-card">
              <Users size={32} />
              <h3>Patient Education</h3>
              <p>Helping people understand exercises and recovery methods.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section treatments-section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR SPECIALIZATIONS"
            title="Physiotherapy Services and Treatments"
            description="Explore our specialized physiotherapy treatments tailored to restore comfort, strength, and mobility."
            align="center"
          />

          <div className="treatments-grid">
            {treatments.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="treatment-card" key={index}>
                  <div className="about-icon">
                    <Icon size={28} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TREATMENT METHODS */}
      <section className="section methods-section">
        <div className="container methods-container">
          <div>
            <span className="section-eyebrow">TREATMENT METHODS</span>
            <h2 className="section-title">
              Supporting Every Step of Your Recovery
            </h2>
            <p className="section-description">
              Rehabilitation approaches can be tailored
              according to an individual's assessment,
              condition and recovery goals.
            </p>

            <div className="methods-list">
              {methods.map((method, index) => (
                <p key={index}>
                  <CheckCircle size={19} />
                  {method}
                </p>
              ))}
            </div>
          </div>

          <div className="methods-image">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85"
              alt="Guided rehabilitation exercise"
            />
          </div>
        </div>
      </section>

      {/* PHYSIOTHERAPISTS */}
      <section className="section professionals-section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR PROFESSIONALS"
            title="Meet Our Physiotherapy Team"
            description="Qualified physiotherapists committed to personalized assessment, clear communication, and lasting recovery."
            align="center"
          />

          <div className="professionals-grid">
            {professionals.map((person, index) => (
              <article className="professional-card" key={index}>
                <div className="professional-icon">
                  <Stethoscope size={34} />
                </div>
                <h3>{person.name}</h3>
                <span>{person.role}</span>
                <p>{person.qualification}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PATIENT CARE AND FACILITIES */}
      <section className="section patient-care-section">
        <div className="container patient-care-container">
          <div className="patient-care-image">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85"
              alt="Healthcare facility interior"
            />
          </div>

          <div>
            <span className="section-eyebrow">PATIENT CARE</span>
            <h2 className="section-title">
              A Welcoming Environment for Rehabilitation
            </h2>
            <p className="section-description">
              A positive rehabilitation experience includes
              clear communication, a comfortable environment
              and guidance throughout the recovery journey.
            </p>

            <div className="patient-care-points">
              <p><CheckCircle size={18} /> Dedicated treatment spaces</p>
              <p><CheckCircle size={18} /> Exercise and rehabilitation areas</p>
              <p><CheckCircle size={18} /> Patient-focused communication</p>
              <p><CheckCircle size={18} /> Progress monitoring and guidance</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container">
          <SectionTitle
            eyebrow="WHY CHOOSE US"
            title="A Patient-First Approach"
            description="The principles behind the PhysioCare experience."
            align="center"
          />

          <div className="why-grid">
            <article className="why-card">
              <HeartPulse size={30} />
              <h3>Personalized Attention</h3>
              <p>Care approaches based on individual needs and goals.</p>
            </article>

            <article className="why-card">
              <ShieldCheck size={30} />
              <h3>Patient-Focused Care</h3>
              <p>Clear communication and a supportive environment.</p>
            </article>

            <article className="why-card">
              <Users size={30} />
              <h3>Supportive Environment</h3>
              <p>Guidance throughout the rehabilitation journey.</p>
            </article>
          </div>
        </div>
      </section>

      {/* APPOINTMENT CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Take the Next Step?</h2>
          <p>Contact us to discuss your physiotherapy enquiry.</p>
          <Link to="/contact" className="primary-btn">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default About;
