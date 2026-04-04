import { useEffect, useMemo, useState } from 'react'
import heroImage from './assets/cleaning-1.jpg'
import homeCleaningImage from './assets/cleaning-2.jpeg'
import officeCleaningImage from './assets/cleaning-3.jpeg'
import deepCleanImage from './assets/cleaning-4.jpeg'
import moveInOutImage from './assets/cleaning-5.jpeg'
import aboutImage from './assets/cleaning-6.jpg'

/* ── Inline SVG Icons ── */

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const StarIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
)

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" />
  </svg>
)

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
)

const LeafIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 20A7 7 0 019.8 6.9C15.5 4.9 17 3.5 17 3.5s2 1.5 2 7.5c0 3.5-2 6-4 7.5" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

const ThumbsUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
  </svg>
)

const SparkleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v18M3 12h18M5.63 5.63l12.74 12.74M18.37 5.63L5.63 18.37" />
  </svg>
)

const FiveStars = () => (
  <div className="testimonial-stars" aria-label="5 out of 5 stars">
    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
  </div>
)

/* ── Data ── */

const services = [
  {
    title: 'Regular Home Cleaning',
    desc: 'Consistent, thorough cleaning that keeps your home fresh and welcoming — on a schedule that works for your household.',
    features: [
      'Kitchen and bathroom deep wipe-down',
      'Dusting, vacuuming, and mopping throughout',
      'Bedroom and living area refresh',
      'Weekly, bi-weekly, or monthly visits',
    ],
    image: homeCleaningImage,
    alt: 'Professional home cleaning service',
  },
  {
    title: 'Commercial Cleaning',
    desc: 'Clean, professional workspaces that make the right impression on clients and keep your team comfortable.',
    features: [
      'Office desks and communal areas',
      'Restroom sanitisation and restock',
      'Kitchen and breakroom cleaning',
      'Flexible after-hours scheduling',
    ],
    image: officeCleaningImage,
    alt: 'Office and commercial cleaning',
  },
  {
    title: 'Deep Cleaning',
    desc: 'An intensive, top-to-bottom clean for spaces that need a serious refresh — seasonal, pre-event, or just overdue.',
    features: [
      'Detailed appliance and fixture cleaning',
      'Skirting boards, vents, and hard-to-reach areas',
      'Grout, tile, and surface restoration',
      'Inside cupboard and wardrobe wipe-down',
    ],
    image: deepCleanImage,
    alt: 'Deep cleaning service',
  },
  {
    title: 'End of Tenancy',
    desc: 'A meticulous clean designed to meet letting agent and landlord standards — helping you secure your full deposit back.',
    features: [
      'Full property top-to-bottom clean',
      'Oven and appliance cleaning included',
      'Window sills, frames, and fittings',
      'Inspection-ready finish guaranteed',
    ],
    image: moveInOutImage,
    alt: 'End of tenancy cleaning',
  },
]

const testimonials = [
  {
    text: "EverClean have been looking after our home fortnightly for six months now. They are always punctual, thorough, and the house feels genuinely refreshed every single time. One of the best decisions we have made.",
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    initial: 'S',
  },
  {
    text: "We use EverClean for our office and the difference is noticeable. The team is professional, discreet, and consistent. Our clients have commented on how well-kept the space always feels.",
    name: 'James Thornton',
    role: 'Business Owner',
    initial: 'J',
  },
  {
    text: "Booked an end-of-tenancy clean and the result was honestly amazing. Every surface, every corner, completely spotless. Got our full deposit back without a single issue. Highly recommend.",
    name: 'Priya Kapoor',
    role: 'Tenant',
    initial: 'P',
  },
]

const faqs = [
  {
    q: 'What is included in a regular home clean?',
    a: 'Our regular clean covers all main living areas including kitchens, bathrooms, bedrooms, and living rooms. This includes dusting, vacuuming, mopping, surface wiping, bathroom sanitisation, and kitchen cleaning. We can customise the clean to focus on the areas that matter most to you.',
  },
  {
    q: 'Are your cleaning staff vetted and insured?',
    a: 'Yes. Every member of our team undergoes thorough background checks and is fully insured. We take your trust seriously — you can feel confident knowing that professional, vetted cleaners are looking after your space.',
  },
  {
    q: 'Can I reschedule or cancel a booking?',
    a: 'Absolutely. We understand that plans change. You can reschedule or cancel with at least 24 hours notice at no charge. Just get in touch by phone or email and we will sort it out promptly.',
  },
  {
    q: 'Do I need to provide cleaning supplies?',
    a: 'No. Our team arrives fully equipped with professional-grade cleaning products and equipment. If you have preferences for specific eco-friendly products or have particular requirements, just let us know and we will accommodate.',
  },
  {
    q: 'How quickly can I book a first clean?',
    a: 'We typically offer same-week availability for most services. Once you submit a quote request, we respond within 24 hours with scheduling options. For urgent requests, give us a call and we will do our best to fit you in.',
  },
]

/* ── App ── */

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const year = useMemo(() => String(new Date().getFullYear()), [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)
  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i))

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* ════ HEADER ════ */}
      <header className="site-header" id="top">
        <nav className="nav container" aria-label="Primary">
          <a className="brand" href="#top" aria-label="EverClean Services — Home">
            <span className="brand-mark" aria-hidden="true">EC</span>
            <span className="brand-name">EverClean</span>
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="nav-links"
            onClick={() => setIsMenuOpen((v) => !v)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>

          <div className={`nav-links${isMenuOpen ? ' open' : ''}`} id="nav-links">
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a className="btn btn-small" href="#contact" onClick={closeMenu}>Get a Quote</a>
          </div>
        </nav>
      </header>

      <main id="main">

        {/* ════ HERO ════ */}
        <section className="hero" aria-label="Introduction">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <SparkleIcon />
                Trusted by 500+ homes and offices
              </div>

              <h1>Professional cleaning that gives you back your time</h1>

              <p className="hero-lead">
                Reliable, thorough, and stress-free. EverClean delivers meticulous
                home and office cleaning with flexible scheduling, transparent
                pricing, and a spotless result — every visit.
              </p>

              <div className="hero-cta">
                <a className="btn" href="#contact">Get a Free Quote</a>
                <a className="btn btn-outline" href="#services">View Our Services</a>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-icon"><ShieldIcon /></div>
                  <div className="hero-stat-text">
                    <strong>Fully Insured</strong>
                    <span>Vetted and background-checked</span>
                  </div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-icon"><ClockIcon /></div>
                  <div className="hero-stat-text">
                    <strong>Same-Week Booking</strong>
                    <span>Fast, flexible scheduling</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-media">
              <div className="hero-image-frame">
                <img
                  src={heroImage}
                  alt="Professional cleaner at work in a bright, modern home"
                  loading="eager"
                />
              </div>

              <div className="hero-floating-card">
                <div>
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                  </div>
                  <strong>4.9 out of 5</strong>
                  <span>Based on 200+ reviews</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════ TRUST BAR ════ */}
        <section className="trust-bar" aria-label="Trust indicators">
          <div className="container trust-bar-grid">
            <div className="trust-bar-item">
              <div className="trust-bar-icon"><StarIcon /></div>
              <div className="trust-bar-label">
                <strong>4.9-Star Rated</strong>
                <span>Consistently excellent reviews</span>
              </div>
            </div>
            <div className="trust-bar-item">
              <div className="trust-bar-icon"><UsersIcon /></div>
              <div className="trust-bar-label">
                <strong>500+ Clients Served</strong>
                <span>Homes and businesses</span>
              </div>
            </div>
            <div className="trust-bar-item">
              <div className="trust-bar-icon"><ShieldIcon /></div>
              <div className="trust-bar-label">
                <strong>Fully Insured</strong>
                <span>Complete peace of mind</span>
              </div>
            </div>
            <div className="trust-bar-item">
              <div className="trust-bar-icon"><ClockIcon /></div>
              <div className="trust-bar-label">
                <strong>Same-Week Availability</strong>
                <span>Book when you need us</span>
              </div>
            </div>
          </div>
        </section>

        {/* ════ SERVICES ════ */}
        <section className="section" id="services" aria-label="Our services">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Services</span>
              <h2>Cleaning solutions for every space</h2>
              <p>
                From regular home maintenance to intensive deep cleans, we deliver
                a meticulous standard of service tailored to your needs.
              </p>
            </div>

            <div className="services-grid">
              {services.map((svc) => (
                <article className="service-card" key={svc.title}>
                  <div className="service-card-image">
                    <img src={svc.image} alt={svc.alt} loading="lazy" />
                  </div>
                  <div className="service-card-body">
                    <h3>{svc.title}</h3>
                    <p className="service-card-desc">{svc.desc}</p>
                    <ul className="service-features">
                      {svc.features.map((f) => (
                        <li key={f}><CheckIcon /> {f}</li>
                      ))}
                    </ul>
                    <a className="service-card-link" href="#contact">
                      Request a quote <ArrowRightIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ════ HOW IT WORKS ════ */}
        <section className="section section-alt" id="how-it-works" aria-label="How it works">
          <div className="container">
            <div className="section-header">
              <span className="section-label">How It Works</span>
              <h2>Three simple steps to a cleaner space</h2>
              <p>
                Getting started is easy. No lengthy contracts, no hidden fees —
                just a straightforward process from enquiry to clean.
              </p>
            </div>

            <div className="steps-grid">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Tell us about your space</h3>
                <p>
                  Share your requirements through our quick form — property type,
                  size, and any specific needs. It takes less than two minutes.
                </p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h3>Receive your quote</h3>
                <p>
                  We will respond within 24 hours with clear, transparent pricing.
                  No surprises, no obligation — just an honest quote.
                </p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h3>Enjoy your clean space</h3>
                <p>
                  Our vetted, professional team handles everything. You come back
                  to a spotless home or office — guaranteed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ════ WHY CHOOSE US ════ */}
        <section className="section" id="about" aria-label="Why choose EverClean">
          <div className="container why-grid">
            <div className="why-image">
              <img src={aboutImage} alt="Our professional cleaning team" loading="lazy" />
            </div>

            <div className="why-content">
              <span className="section-label">Why EverClean</span>
              <h2>A cleaning service you can actually rely on</h2>
              <p className="why-lead">
                We built EverClean on a simple idea: cleaning should be easy to
                book, consistently excellent, and handled by people you can trust.
              </p>

              <div className="why-points">
                <div className="why-point">
                  <div className="why-point-icon"><CheckIcon /></div>
                  <div>
                    <h3>Detail-focused approach</h3>
                    <p>Clean lines, fresh surfaces, and finishing touches that make your space feel elevated — not just tidied.</p>
                  </div>
                </div>
                <div className="why-point">
                  <div className="why-point-icon"><ShieldIcon /></div>
                  <div>
                    <h3>Vetted and insured team</h3>
                    <p>Every cleaner is background-checked and fully insured so you can feel confident about who is in your space.</p>
                  </div>
                </div>
                <div className="why-point">
                  <div className="why-point-icon"><LeafIcon /></div>
                  <div>
                    <h3>Eco-friendly options</h3>
                    <p>We offer sustainable, non-toxic cleaning products on request — effective cleaning that respects your home and the environment.</p>
                  </div>
                </div>
                <div className="why-point">
                  <div className="why-point-icon"><CalendarIcon /></div>
                  <div>
                    <h3>Flexible scheduling</h3>
                    <p>Weekly, bi-weekly, monthly, or one-off. Reschedule any time with at least 24 hours notice — no penalties.</p>
                  </div>
                </div>
                <div className="why-point">
                  <div className="why-point-icon"><ThumbsUpIcon /></div>
                  <div>
                    <h3>Satisfaction guaranteed</h3>
                    <p>Not happy with any aspect of our clean? Let us know within 24 hours and we will come back and put it right — free of charge.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════ TESTIMONIALS ════ */}
        <section className="section section-alt" aria-label="Client testimonials">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Testimonials</span>
              <h2>What our clients say</h2>
              <p>
                Real feedback from homeowners, tenants, and business owners who
                trust EverClean with their spaces.
              </p>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((t) => (
                <div className="testimonial-card" key={t.name}>
                  <FiveStars />
                  <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.initial}</div>
                    <div className="testimonial-author-info">
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════ FAQ ════ */}
        <section className="section" id="faq" aria-label="Frequently asked questions">
          <div className="container">
            <div className="section-header">
              <span className="section-label">FAQ</span>
              <h2>Common questions</h2>
              <p>
                Everything you need to know before booking. If your question is
                not here, feel free to get in touch.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div className="faq-item" key={i}>
                  <button
                    className="faq-button"
                    type="button"
                    aria-expanded={openFaq === i}
                    onClick={() => toggleFaq(i)}
                  >
                    {faq.q}
                    <ChevronDownIcon />
                  </button>
                  {openFaq === i && (
                    <div className="faq-answer">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════ CTA BANNER ════ */}
        <section className="cta-banner" aria-label="Call to action">
          <div className="container">
            <h2>Ready for a cleaner, fresher space?</h2>
            <p>
              Get in touch today for a free, no-obligation quote. We typically
              respond within a few hours.
            </p>
            <a className="btn btn-white" href="#contact">
              Get Your Free Quote
            </a>
          </div>
        </section>

        {/* ════ CONTACT ════ */}
        <section className="section" id="contact" aria-label="Contact and quote request">
          <div className="container contact-grid">
            <div>
              <span className="section-label">Contact</span>
              <h2 style={{ fontSize: 'clamp(28px, 3vw, 36px)', letterSpacing: '-0.03em', marginBottom: '12px' }}>
                Get in touch
              </h2>
              <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                Share a few details about your space and cleaning needs. We will
                respond promptly with availability and a clear, honest quote.
              </p>

              <div className="contact-info-cards">
                <div className="contact-info-card">
                  <div className="contact-info-icon"><PhoneIcon /></div>
                  <div>
                    <div className="contact-info-label">Phone</div>
                    <div className="contact-info-value">
                      <a href="tel:+15550123456">(022) 123-4567</a>
                    </div>
                  </div>
                </div>
                <div className="contact-info-card">
                  <div className="contact-info-icon"><MailIcon /></div>
                  <div>
                    <div className="contact-info-label">Email</div>
                    <div className="contact-info-value">
                      <a href="mailto:hello@everclean.example">hello@everclean.example</a>
                    </div>
                  </div>
                </div>
                <div className="contact-info-card">
                  <div className="contact-info-icon"><MapPinIcon /></div>
                  <div>
                    <div className="contact-info-label">Service Area</div>
                    <div className="contact-info-value">Your City and surrounding areas</div>
                  </div>
                </div>
              </div>

              <div className="contact-hours">
                <h4>Business Hours</h4>
                <p>Monday – Friday: 8:00am – 6:00pm</p>
                <p>Saturday: 9:00am – 4:00pm</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            <form className="form" action="#" method="post" aria-label="Quote request form">
              <div className="form-title">Request a Quote</div>
              <p className="form-subtitle">Fill in the details below and we will get back to you within 24 hours.</p>

              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" autoComplete="name" required placeholder="Jane Smith" />
              </div>

              <div className="field-grid">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required placeholder="jane@email.com" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(022) 123-4567" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Regular Home Cleaning</option>
                  <option>Commercial Cleaning</option>
                  <option>Deep Cleaning</option>
                  <option>End of Tenancy</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">Tell us about your space</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Approximate size, number of rooms, any specific requirements or preferred dates."
                />
              </div>

              <button className="btn" type="submit">Send Quote Request</button>
              <p className="form-note">No obligation. We respond within 24 hours.</p>
            </form>
          </div>
        </section>
      </main>

      {/* ════ FOOTER ════ */}
      <footer className="footer" aria-label="Site footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#top" aria-label="EverClean — Home">
                <span className="brand-mark" aria-hidden="true">EC</span>
                <span className="brand-name">EverClean</span>
              </a>
              <p className="footer-desc">
                Professional residential and commercial cleaning. Reliable service,
                vetted staff, and a spotless finish — every time.
              </p>
            </div>

            <div>
              <div className="footer-heading">Quick Links</div>
              <nav className="footer-link-list" aria-label="Footer navigation">
                <a href="#services">Services</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#about">About</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact</a>
              </nav>
            </div>

            <div>
              <div className="footer-heading">Services</div>
              <ul className="footer-link-list">
                <li>Regular Home Cleaning</li>
                <li>Commercial Cleaning</li>
                <li>Deep Cleaning</li>
                <li>End of Tenancy</li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Contact</div>
              <ul className="footer-link-list">
                <li><a href="tel:+15550123456">(022) 123-4567</a></li>
                <li><a href="mailto:hello@everclean.example">hello@everclean.example</a></li>
                <li>Mon – Fri: 8am – 6pm</li>
                <li>Sat: 9am – 4pm</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {year} EverClean Services. All rights reserved.</span>
            <span>Insured &bull; Vetted &bull; Trusted</span>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
