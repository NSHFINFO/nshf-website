import {
  ArrowRight,
  Check,
  Heart,
  Mail,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import SectionHeading from './components/SectionHeading';
import WorkCard from './components/WorkCard';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import {
  approachSteps,
  beneficiaries,
  contact,
  focusCards,
  involvementOptions,
  organization,
  values,
  workAreas,
} from './data/siteData';

export default function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroCarousel />

        <section className="welcome strip-section" aria-label="Welcome statement">
          <div className="container welcome__grid">
            <div>
              <p className="eyebrow">Welcome to NSHF</p>
              <h2>Compassion can turn hardship into hope.</h2>
            </div>
            <div>
              <p>
                Nani Ko Sapana, meaning “A Little Girl’s Dream,” is an independent nonprofit humanitarian organization dedicated to improving the lives of vulnerable individuals and communities throughout Nepal.
              </p>
              <a className="text-link text-link--large" href="#about">
                Learn more about us <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section section--soft">
          <div className="container">
            <SectionHeading
              eyebrow="Our Purpose"
              title="A promise built on compassion, dignity, and hope"
              description="We believe every person deserves dignity, every child deserves hope, and every act of kindness—no matter how small—has the power to change a life."
            />

            <div className="mission-grid">
              <article className="mission-card mission-card--dark">
                <span className="mission-card__label">Our Mission</span>
                <h3>Restore hope through meaningful humanitarian action.</h3>
                <p>
                  To improve the lives of vulnerable individuals and communities through compassionate humanitarian assistance, education, community support, and sustainable initiatives that promote dignity.
                </p>
              </article>
              <article className="mission-card mission-card--photo">
                <img src={`${import.meta.env.BASE_URL}images/mission-vision.svg`} alt="Abstract illustration of communities and Nepal's landscape" />
                <div className="mission-card__content">
                  <span className="mission-card__label">Our Vision</span>
                  <h3>A Nepal where every person is seen, included, and supported.</h3>
                </div>
              </article>
            </div>

            <div className="values-grid">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article className="value-card" key={value.title}>
                    <Icon aria-hidden="true" size={23} />
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="story" className="section story-section">
          <div className="container story-grid">
            <div className="story-visual">
              <img src={`${import.meta.env.BASE_URL}images/story-dream.svg`} alt="Symbolic illustration of a child looking toward a hopeful sunrise over Nepal" />
              <div className="story-quote">
                <Quote size={24} aria-hidden="true" />
                <p>{organization.quote}</p>
              </div>
            </div>
            <div className="story-copy">
              <p className="eyebrow">Our Story</p>
              <h2>From a childhood promise to a shared humanitarian mission</h2>
              <p>
                After losing both her parents and grandparents as a child, founder Nani Gurung experienced poverty, hunger, loneliness, mistreatment, and limited educational opportunities.
              </p>
              <p>
                Through those hardships, she held onto one promise: to dedicate her life to helping others facing similar struggles. Years later, that promise became Nani Ko Sapana Humanity Foundation.
              </p>
              <div className="meaning-card">
                <span><strong>Nani</strong> means Little Girl</span>
                <span><strong>Sapana</strong> means Dream</span>
                <span><strong>Nani Ko Sapana</strong> means A Little Girl’s Dream</span>
              </div>
              <a className="button button--outline" href="#founder">Read the founder's message</a>
            </div>
          </div>
        </section>

        <section id="work" className="section section--cream">
          <div className="container">
            <SectionHeading
              eyebrow="Our Work"
              title="Practical support, delivered with respect"
              description="We work alongside communities to respond to immediate needs while helping build stronger and more caring futures."
            />
            <div className="work-grid">
              {workAreas.map((item) => <WorkCard item={item} key={item.title} />)}
            </div>
          </div>
        </section>

        <section className="section beneficiaries-section">
          <div className="container beneficiaries-grid">
            <div className="beneficiaries-copy">
              <p className="eyebrow eyebrow--light">Who We Serve</p>
              <h2>Humanity has no boundaries.</h2>
              <p>
                We proudly serve people regardless of religion, ethnicity, gender, or background, while extending compassion to vulnerable animals and all living beings.
              </p>
              <div className="principle-row">
                <span><ShieldCheck size={20} /> Without discrimination</span>
                <span><Heart size={20} /> With dignity and care</span>
              </div>
            </div>
            <div className="beneficiary-list">
              {beneficiaries.map((item) => (
                <div key={item}><Check size={18} aria-hidden="true" /> {item}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section section--soft">
          <div className="container">
            <SectionHeading
              eyebrow="How We Work"
              title="Community-led, collaborative, and accountable"
              description="Every donation and every hour of volunteer service should create meaningful impact. Our approach keeps communities at the center of the work."
            />
            <div className="approach-grid">
              {approachSteps.map((step) => (
                <article key={step.number} className="approach-card">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section focus-section">
          <div className="container">
            <div className="focus-header">
              <SectionHeading
                eyebrow="Program Focus"
                title="Where compassion becomes action"
                description="These are the Foundation's priority areas. Verified project reports and impact figures can be added here as programs are completed."
                align="left"
              />
              <a className="button button--outline" href="#contact">Discuss a project</a>
            </div>
            <div className="focus-grid">
              {focusCards.map((card) => (
                <article className="focus-card" key={card.title}>
                  <img src={card.image} alt="" />
                  <div className="focus-card__body">
                    <span>{card.category}</span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="transparency-note">
              <ShieldCheck size={25} aria-hidden="true" />
              <div>
                <strong>Transparency first</strong>
                <p>No unverified impact numbers are displayed. Project totals, beneficiaries, budgets, and reports should be published only after confirmation.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="get-involved" className="section get-involved-section">
          <div className="container">
            <SectionHeading
              eyebrow="Get Involved"
              title="Meaningful change begins with people who care"
              description="Whether you donate, volunteer, partner with us, sponsor a project, or share our mission, you become part of creating hope."
            />
            <div className="involvement-grid">
              {involvementOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <article className="involvement-card" key={option.title}>
                    <Icon size={28} aria-hidden="true" />
                    <h3>{option.title}</h3>
                    <p>{option.text}</p>
                    <a href={option.link}>{option.linkLabel} <ArrowRight size={16} /></a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="founder" className="section founder-section">
          <div className="container founder-grid">
            <div className="founder-image-wrap">
              <img src={`${import.meta.env.BASE_URL}images/founder-placeholder.svg`} alt="Placeholder for a professional portrait of founder Nani Gurung" />
              <span>Replace with official founder photo</span>
            </div>
            <div className="founder-copy">
              <p className="eyebrow">Founder's Message</p>
              <Quote size={38} aria-hidden="true" />
              <h2>What began as my childhood dream has become a shared mission.</h2>
              <p>
                The hardships I experienced after losing my parents and grandparents taught me the importance of kindness and inspired me to make a promise: if I was ever given the opportunity, I would dedicate my life to helping those facing similar challenges.
              </p>
              <p>
                Today, that promise lives on through Nani Ko Sapana Humanity Foundation and our dedicated team of young Nepali volunteers. Together, we are committed to serving vulnerable individuals and communities with compassion, dignity, and integrity.
              </p>
              <div className="founder-signature">
                <strong>Nani Gurung</strong>
                <span>Founder &amp; President</span>
              </div>
            </div>
          </div>
        </section>

        <section className="donation-cta">
          <div className="donation-cta__image" aria-hidden="true" />
          <div className="container donation-cta__content">
            <p className="eyebrow eyebrow--light">Support Our Mission</p>
            <h2>Help turn A Little Girl's Dream into hope for others.</h2>
            <p>
              Every contribution—through donating, volunteering, partnering, or sharing our mission—helps restore hope, protect dignity, and improve lives.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#contact">Donate Today</a>
              <a className="button button--ghost" href="#contact">Sponsor a Project</a>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Contact Us</p>
              <h2>Start a conversation with our team.</h2>
              <p>
                Reach out about donations, volunteering, partnerships, project sponsorship, or humanitarian support. Official contact information can be added before launch.
              </p>
              <div className="contact-details">
                <div><MapPin size={21} /><span><small>Location</small>{contact.location}</span></div>
                <div><Mail size={21} /><span><small>Email</small>{contact.email || 'Official email to be added'}</span></div>
                <div><Phone size={21} /><span><small>Phone</small>{contact.phone || 'Official phone to be added'}</span></div>
              </div>
              <div className="contact-promise">
                <Sparkles size={20} />
                <span>{organization.closingSlogan}</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
