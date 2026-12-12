import { useState } from "react";
import partnerCoca from "./assets/partner-coca.png";
import partnerMarkSquare from "./assets/partner-mark-square.jpeg";
import partnerMolecule53 from "./assets/partner-molecule53.png";
import partnerObjktss from "./assets/partner-objktss.png";
import partnerWordmark from "./assets/partner-wordmark.png";
import projectCleanswipe from "./assets/project-cleanswipe.png";
import projectDharma from "./assets/project-dharma.png";
import projectEdublast from "./assets/project-edublast.png";
import projectMolecule53 from "./assets/project-molecule53.png";
import projectOmnirems from "./assets/project-omnirems.png";
import projectPhysio from "./assets/project-physio.jpeg";

const services = [
  {
    number: "01",
    title: "Social Presence",
    copy: "For businesses looking to establish a consistent and professional social media presence.",
    price: "₹20,000 to ₹40,000",
  },
  {
    number: "02",
    title: "Brand & Growth",
    copy: "For businesses ready to strengthen their brand, expand their reach and build a more consistent marketing engine.",
    price: "₹40,000 to ₹1L",
  },
  {
    number: "03",
    title: "Integrated Growth Partner",
    copy: "For businesses seeking an integrated creative and marketing partner across branding, content production, digital marketing, search and performance.",
    price: "₹75,000 to ₹2.5L",
  },
  {
    number: "04",
    title: "Custom Projects",
    copy: "For branding, website development, campaigns, film production, digital products and AI automation, we develop project-specific proposals based on scope and requirements.",
    price: "Scoped to the brief",
  },
];

const workImages = [
  ["/media/work-kiwaro.webp", "Kiwaro"],
  ["/media/work-avera.webp", "Avera"],
  ["/media/work-koho.webp", "Koho"],
  ["/media/work-kura.webp", "Kura"],
];

const projects = [
  ["Edublast", "An innovative AI based Ed-tech company", projectEdublast],
  ["Molecule 53", "A research led clinical skin care company", projectMolecule53],
  ["Dharma Awakening", "USA based Indian cultural awareness company", projectDharma],
  ["Cleanswipe", "USA based commercial window-cleaning business", projectCleanswipe],
  ["PhysioSudheesh", "Specialist in sports physiotherapy", projectPhysio],
  ["Omnirems", "B2B voice based customer tracking software", projectOmnirems],
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <section id="top" className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="period">.</span>
          <h1>We make brands<br />visible &amp; position it<br />for growth</h1>
          <p>A strategy-led creative &amp; marketing studio building social media presence, websites,<br className="desktop" /> Google &amp; Meta ads and more for brands that want to stand out.</p>
          <a href="#scope" className="light-btn">Build your scope <Arrow /></a>
        </div>
      </section>

      <section className="partners">
        <div className="rounded-panel">
          <h2>Working alongside ambitious businesses to<br />build what comes next.</h2>
          <div className="wordmarks">
            <img className="partner-square" src={partnerMarkSquare} alt="Partner logo" />
            <img className="partner-objktss" src={partnerObjktss} alt="Objktss" />
            <img className="partner-wordmark" src={partnerWordmark} alt="Partner wordmark" />
            <img className="partner-coca" src={partnerCoca} alt="Coca" />
            <img className="partner-molecule" src={partnerMolecule53} alt="Molecule 53" />
          </div>
        </div>
      </section>

      <section className="work-strip" id="work">
        <div className="section-heading"><h2>Some of our <span>Work</span>.</h2><a href="#">View all work <Arrow /></a></div>
        <div className="project-row">
          {workImages.map(([image, name]) => <figure key={name}><img src={image} alt={name} /></figure>)}
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-heading"><h2>Four packages.<br />One <span>operating model</span>.</h2></div>
        <div className="service-list">
          {services.map((service) => <article key={service.number}>
            <small>{service.number}</small>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <div><span>Typical engagement</span><b>{service.price}</b></div>
            <a href="#">View service <Arrow /></a>
          </article>)}
        </div>
      </section>

      <section className="framework">
        <h2>A strong brand doesn't<br />just get noticed.</h2>
        <p className="framework-kicker">It earns its place in the market.</p>
        <div className="framework-grid">
          <article><b>01</b><h3>Own a distinct position.</h3><p>Know what makes you different, who you matter to and why people should choose you. We build clear brand positioning that gives your business a meaningful edge in a competitive market.</p></article>
          <article><b>02</b><h3>Create a consistent experience.</h3><p>Every interaction shapes perception. From your identity and communication to your digital presence and customer experience, we make sure your brand speaks with one recognisable voice.</p></article>
          <article><b>03</b><h3>Build to grow.</h3><p>A brand should never be limited to where a business is today. We create adaptable brand systems that evolve with your ambitions, stay consistent across touchpoints and grow with your business.</p></article>
        </div>
      </section>

      <section id="studio" className="studio">
        <div><small>ABOUT THE STUDIO</small><h2><span>Three years.</span><br />50+ projects.<br />Counting.</h2></div>
        <div><p>We're a creative company driven by business ambition, not creative applause. We believe great work should do more than look good. It should create value, build relevance and move businesses forward.</p><p><b>Strategy creates direction. Results make the difference.</b></p></div>
      </section>

      <section className="featured" id="clients">
        <div className="section-heading"><h2>Real brands.<br />Real <span>results</span>.</h2></div>
        <div className="featured-grid">
          {projects.map((project, i) => <article key={project[0]}><img src={project[2]} alt={project[0]} /><small>0{i + 1}/</small><h3>{project[0]}</h3><p>{project[1]}</p></article>)}
        </div>
      </section>

      <section id="scope" className="scope">
        <h2>Building something <span>ambitious?</span><br />Let's put a plan behind it</h2>
        <p>Whether you're building a brand, launching something new or taking your business to its next stage, let's figure out what it takes to get there.</p>
        <a href="#" className="orange-btn">Plan my project <Arrow /></a>
        <div className="scope-trust"><b>50+</b> brands built with this exact stack <i /><b>3 days</b> to get onboarded</div>
      </section>

      <section className="testimonial">
        <small>THE WORK, IN THEIR WORDS</small>
        <blockquote>Working with the team has been a genuinely great experience. They understood what we were trying to achieve, brought fresh ideas to the table and delivered work that exceeded our expectations.</blockquote>
        <div><b>Benita</b><span>Marketing · Tessa</span></div>
      </section>

      <section className="beyond">
        <div><h2>Stories behind the work</h2></div>
        <a className="video-card" href="#"><img src="/media/beyond.jpg" alt="Beyond the Brief" /><i>▶</i><b>The Invictus Rebrand <Arrow /></b></a>
      </section>

      <footer id="contact">
        <h2>Good businesses deserve to be seen differently. We bring ideas, creativity and technology together to help them challenge conventions, capture attention and create lasting impact.</h2>
        <div className="footer-contact"><a href="mailto:hello@storyworksmedia.com">hello@storyworksmedia.com</a><a href="tel:+917842369939">+91 7842369939</a></div>
        <div className="footer-bottom"><b>storyworks</b><span>Founded in Bangalore · Working globally</span><span>© 2026 Storyworks Media</span></div>
      </footer>

      <nav className="site-nav">
        <a className="logo" href="#top" aria-label="Storyworks home">storyworks</a>
        <div className="nav-links">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#clients">Clients</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <button className="search" aria-label="Search">⌕</button>
          <a className="quote-btn" href="#scope">Get a quote <Arrow /></a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {menuOpen && <div className="mobile-menu">
        {[
          ["Work", "work"],
          ["Services", "services"],
          ["Clients", "clients"],
          ["Contact", "contact"],
        ].map(([label, target]) =>
          <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}>{label}</a>
        )}
      </div>}
    </main>
  );
}
