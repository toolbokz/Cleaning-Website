import { useEffect, useMemo, useState } from 'react'
import heroImage from './assets/cleaning-1.jpg'
import homeCleaningImage from './assets/cleaning-2.jpeg'
import officeCleaningImage from './assets/cleaning-3.jpeg'
import deepCleanImage from './assets/cleaning-4.jpeg'
import moveInOutImage from './assets/cleaning-5.jpeg'
import aboutImage from './assets/cleaning-6.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const year = useMemo(() => String(new Date().getFullYear()), [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <nav className="nav" aria-label="Primary">
          <a className="brand" href="#top" aria-label="EverClean Services">
            <span className="brand-mark" aria-hidden="true">
              EC
            </span>
            <span className="brand-name">EverClean</span>
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen ? 'true' : 'false'}
            aria-controls="nav-links"
            onClick={() => setIsMenuOpen((v) => !v)}
          >
            <span className="nav-toggle-bar" aria-hidden="true"></span>
            <span className="nav-toggle-bar" aria-hidden="true"></span>
            <span className="nav-toggle-bar" aria-hidden="true"></span>
          </button>

          <div className={`nav-links${isMenuOpen ? ' open' : ''}`} id="nav-links">
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
            <a className="btn btn-small" href="#contact" onClick={closeMenu}>
              Get a Quote
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-label="Hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Residential • Commercial • Move-in/Move-out</p>
              <h1>Elegant cleaning, consistently spotless results.</h1>
              <p className="lead">
                EverClean Services delivers detail-focused cleaning with a calm,
                professional experience—clear communication, flexible scheduling, and a
                finish that feels like new.
              </p>
              <div className="hero-cta">
                <a className="btn" href="#contact">
                  Request a Quote
                </a>
                <a className="btn btn-ghost" href="#services">
                  View Services
                </a>
              </div>

              <div className="trust-row" aria-label="Highlights">
                <div className="trust-item">
                  <div className="trust-title">Insured &amp; vetted</div>
                  <div className="trust-sub">For peace of mind</div>
                </div>
                <div className="trust-item">
                  <div className="trust-title">Eco-friendly options</div>
                  <div className="trust-sub">On request</div>
                </div>
                <div className="trust-item">
                  <div className="trust-title">On-time arrivals</div>
                  <div className="trust-sub">Respect for your day</div>
                </div>
              </div>
            </div>

            <div className="hero-media" aria-label="Hero image">
              <div className="media-frame hero-frame">
                <img
                  className="hero-image"
                  src={heroImage}
                  alt="Professional cleaning service"
                  loading="eager"
                />
              </div>

              <div className="hero-cards" aria-label="Quick stats">
                <div className="mini-card">
                  <div className="mini-kpi">4.9★</div>
                  <div className="mini-text">Client rating</div>
                </div>
                <div className="mini-card">
                  <div className="mini-kpi">Same-week</div>
                  <div className="mini-text">Availability</div>
                </div>
                <div className="mini-card">
                  <div className="mini-kpi">Clear</div>
                  <div className="mini-text">Pricing</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-label="Services">
          <div className="container">
            <div className="section-head">
              <h2>Services</h2>
              <p className="muted">
                Choose a package that fits your space. Every visit includes careful
                attention to high-touch areas and a tidy, finished look.
              </p>
            </div>

            <div className="cards">
              <article className="card">
                <div className="card-top">
                  <h3>Home Cleaning</h3>
                  <p className="muted">Weekly, bi-weekly, or monthly upkeep.</p>
                </div>
                <ul className="list">
                  <li>Kitchens &amp; bathrooms</li>
                  <li>Dusting, vacuuming, mopping</li>
                  <li>Bedrooms, living areas, hallways</li>
                </ul>
                <div className="card-media" aria-label="Home Cleaning image">
                  <img className="card-image" src={homeCleaningImage} alt="Home cleaning" loading="lazy" />
                </div>
              </article>

              <article className="card">
                <div className="card-top">
                  <h3>Office Cleaning</h3>
                  <p className="muted">A professional workspace, every morning.</p>
                </div>
                <ul className="list">
                  <li>Desks, common areas, restrooms</li>
                  <li>Trash removal &amp; resets</li>
                  <li>After-hours options</li>
                </ul>
                <div className="card-media" aria-label="Office Cleaning image">
                  <img className="card-image" src={officeCleaningImage} alt="Office cleaning" loading="lazy" />
                </div>
              </article>

              <article className="card">
                <div className="card-top">
                  <h3>Deep Clean</h3>
                  <p className="muted">A refresh for seasonal or special occasions.</p>
                </div>
                <ul className="list">
                  <li>Baseboards, details, fixtures</li>
                  <li>Inside cabinet exteriors</li>
                  <li>Extra attention to buildup areas</li>
                </ul>
                <div className="card-media" aria-label="Deep Clean image">
                  <img className="card-image" src={deepCleanImage} alt="Deep clean" loading="lazy" />
                </div>
              </article>

              <article className="card">
                <div className="card-top">
                  <h3>Move In / Out</h3>
                  <p className="muted">A confident handoff for keys and inspections.</p>
                </div>
                <ul className="list">
                  <li>Empty-home detailed clean</li>
                  <li>Appliance exterior wipe-down</li>
                  <li>Optional add-ons available</li>
                </ul>
                <div className="card-media" aria-label="Move In / Out image">
                  <img className="card-image" src={moveInOutImage} alt="Move in and move out cleaning" loading="lazy" />
                </div>
              </article>
            </div>

            <div className="cta-band" aria-label="Call to action">
              <div>
                <h3>Not sure what you need?</h3>
                <p className="muted">Tell us your space size and goals—we’ll recommend a plan.</p>
              </div>
              <a className="btn" href="#contact">
                Contact Us
              </a>
            </div>
          </div>
        </section>

        <section className="section alt" id="about" aria-label="About">
          <div className="container split">
            <div>
              <div className="section-head">
                <h2>About EverClean</h2>
                <p className="muted">
                  We’re a local team that values trust, consistency, and the quiet satisfaction
                  of a clean space.
                </p>
              </div>

              <div className="about-points">
                <div className="point">
                  <h3>Detail-first approach</h3>
                  <p className="muted">
                    Clean lines, fresh surfaces, and careful finishing touches—so your space feels
                    elevated.
                  </p>
                </div>
                <div className="point">
                  <h3>Respectful &amp; reliable</h3>
                  <p className="muted">
                    Friendly professionals who arrive on time and treat your home or office with care.
                  </p>
                </div>
                <div className="point">
                  <h3>Simple scheduling</h3>
                  <p className="muted">
                    Request a quote in minutes. We’ll confirm details and provide a clear plan.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-media" aria-label="About image">
              <div className="media-frame tall">
                <img className="hero-image" src={aboutImage} alt="About our cleaning team" loading="lazy" />
              </div>

              <div className="badge-grid" aria-label="Credentials">
                <div className="badge">Background-checked staff</div>
                <div className="badge">Supplies provided</div>
                <div className="badge">Satisfaction-focused</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact" aria-label="Contact">
          <div className="container split">
            <div>
              <div className="section-head">
                <h2>Contact</h2>
                <p className="muted">
                  Share a few details and we’ll respond promptly with availability and a
                  straightforward quote.
                </p>
              </div>

              <div className="contact-cards">
                <div className="contact-card">
                  <div className="contact-label">Phone</div>
                  <a className="contact-value" href="tel:+15550123456">
                    (022) 123-4567
                  </a>
                </div>
                <div className="contact-card">
                  <div className="contact-label">Email</div>
                  <a className="contact-value" href="mailto:hello@everclean.example">
                    hello@everclean.example
                  </a>
                </div>
                <div className="contact-card">
                  <div className="contact-label">Service Area</div>
                  <div className="contact-value">Your City • Nearby neighborhoods</div>
                </div>
              </div>

              <div className="note">
                <strong>Tip:</strong> Replace brand name, phone, email, address, and the canonical URL in the page head.
              </div>
            </div>

            <form className="form" action="#" method="post" aria-label="Quote request form">
              <div className="field">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" autoComplete="name" required placeholder="Jane Smith" />
              </div>

              <div className="field-grid">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="jane@domain.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(022) 123-4567"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="service">Service</label>
                <select id="service" name="service" required defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Home Cleaning</option>
                  <option>Office Cleaning</option>
                  <option>Deep Clean</option>
                  <option>Move In / Out</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="message">Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Square footage (approx), number of rooms, pets, preferred dates, and any special requests."
                ></textarea>
              </div>

              <button className="btn" type="submit">
                Send Request
              </button>
              <p className="fineprint">This demo form doesn’t submit anywhere yet.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer" aria-label="Footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand">
              <span className="brand-mark" aria-hidden="true">
                EC
              </span>
              <div>
                <div className="brand-name">EverClean Services</div>
                <div className="muted">Professional cleaning for homes &amp; offices</div>
              </div>
            </div>
          </div>

          <div className="footer-links" aria-label="Footer links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#top">Back to top</a>
          </div>

          <div className="footer-meta">
            <div className="muted">© {year} EverClean Services</div>
            <div className="muted">Insured • Reliable • Detail-focused</div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
