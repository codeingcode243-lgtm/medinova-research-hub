import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Globe2,
  Lightbulb,
  Microscope,
  Pill,
  ScanSearch,
  Scale,
} from "lucide-react";
import researchTeamImage from "@/assets/medinova-research-team-clean.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEDINOVA AI — Better questions for better healthcare" },
      {
        name: "description",
        content:
          "A student-led idea bringing medicine information, scientific research and fresh thinking together for a healthier future.",
      },
      {
        property: "og:title",
        content: "MEDINOVA AI — Better questions for better healthcare",
      },
      {
        property: "og:description",
        content:
          "A student-led idea bringing medicine information, scientific research and fresh thinking together for a healthier future.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const offerings = [
    {
      icon: Pill,
      number: "01",
      title: "MEDI-VAULT",
      text: "A clearer way to explore essential medicines, dosage forms and country-by-country guidance.",
    },
    {
      icon: ScanSearch,
      number: "02",
      title: "Research, with the gaps in view",
      text: "A look across published work to spot questions that may deserve a closer look.",
    },
    {
      icon: CheckCircle2,
      number: "03",
      title: "Evidence you can follow",
      text: "A visible line between information supported by sources and ideas still waiting to be tested.",
    },
    {
      icon: Lightbulb,
      number: "04",
      title: "Ideas from unexpected places",
      text: "Fresh perspectives drawn from biology, agriculture, engineering and computing.",
    },
    {
      icon: Scale,
      number: "05",
      title: "A fair look at what could work",
      text: "Weighing new directions by their promise, practicality, affordability and lasting impact.",
    },
    {
      icon: FlaskConical,
      number: "06",
      title: "Room to learn by doing",
      text: "Interactive scientific visuals and simulations that make complex ideas easier to explore.",
    },
  ];

  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <a className="wordmark" href="#top" aria-label="MEDINOVA AI home">
            <span className="wordmark-icon" aria-hidden="true">
              <Microscope size={20} strokeWidth={1.8} />
            </span>
            <span className="wordmark-name">MEDINOVA</span>
            <span className="wordmark-ai">AI</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#idea">The idea</a>
            <a href="#approach">Our approach</a>
            <a href="#vision">Our vision</a>
          </nav>
          <a className="header-link" href="#approach">
            Explore the project <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <figure className="hero-visual">
          <img
            className="hero-image"
            src={researchTeamImage}
            alt="Two young researchers sharing notes in a university laboratory"
            width={1600}
            height={1104}
            fetchPriority="high"
          />
          <figcaption className="photo-note">
            <span className="photo-note-dot" aria-hidden="true" />
            Good ideas begin with good questions.
          </figcaption>
        </figure>
        <div className="hero-copy" id="main-content">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            A student-led healthcare research project
          </p>
          <h1 id="hero-title">Good healthcare ideas start with better questions.</h1>
          <p className="hero-intro">
            MEDINOVA AI is a project idea for bringing medicine information, scientific research
            and curious minds together — so promising healthcare ideas can start on solid ground.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#approach">
              See how it comes together <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#idea">
              Get to know the idea
            </a>
          </div>
          <a className="scroll-cue" href="#idea" aria-label="Scroll to the idea">
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="idea-section section-wrap" id="idea">
        <div className="section-kicker">
          <span className="section-kicker-line" aria-hidden="true" />
          <span>THE IDEA</span>
        </div>
        <div className="idea-grid">
          <h2>Healthcare questions rarely have just one kind of answer.</h2>
          <div className="idea-copy">
            <p>
              The useful clues can be scattered across medicine, published research and fields we
              might not think to look at first. MEDINOVA AI imagines a more thoughtful way to bring
              them together.
            </p>
            <p>
              It is a proposal for a shared research space: one that helps people understand what
              is known, notice what is missing and develop new directions with care.
            </p>
            <a className="underlined-link" href="#approach">
              A closer look at the approach <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="research-path" aria-label="A path from question to research direction">
          <div className="path-step">
            <span className="path-number">01</span>
            <span>Start with a real health question</span>
          </div>
          <span className="path-connector" aria-hidden="true" />
          <div className="path-step">
            <span className="path-number">02</span>
            <span>See what research tells us</span>
          </div>
          <span className="path-connector" aria-hidden="true" />
          <div className="path-step">
            <span className="path-number">03</span>
            <span>Find a thoughtful next step</span>
          </div>
        </div>
      </section>

      <section className="approach-section" id="approach">
        <div className="section-wrap approach-inner">
          <div className="approach-heading">
            <div>
              <div className="section-kicker">
                <span className="section-kicker-line" aria-hidden="true" />
                <span>WHAT IT BRINGS TOGETHER</span>
              </div>
              <h2>More connected knowledge.<br />More considered ideas.</h2>
            </div>
            <p>
              Each part has a simple role: make reliable information easier to find, and give new
              thinking a stronger place to begin.
            </p>
          </div>
          <div className="offering-grid">
            {offerings.map((offering) => (
              <article className="offering" key={offering.number}>
                <div className="offering-topline">
                  <span className="offering-icon" aria-hidden="true">
                    <offering.icon size={21} strokeWidth={1.65} />
                  </span>
                  <span className="offering-number">{offering.number}</span>
                </div>
                <h3>{offering.title}</h3>
                <p>{offering.text}</p>
              </article>
            ))}
          </div>
          <div className="global-note">
            <Globe2 size={20} strokeWidth={1.7} aria-hidden="true" />
            <p>
              Designed with a wider view in mind — including public health data and the different
              medicine needs of communities around the world.
            </p>
          </div>
        </div>
      </section>

      <section className="evidence-section section-wrap">
        <div className="evidence-heading">
          <div className="section-kicker">
            <span className="section-kicker-line" aria-hidden="true" />
            <span>A PRINCIPLE TO KEEP</span>
          </div>
          <h2>Keep what’s known clear from what’s still a possibility.</h2>
          <p>
            Good research starts with curiosity — and earns trust by being honest about what the
            evidence can and cannot say.
          </p>
        </div>
        <div className="evidence-contrast">
          <div className="evidence-side evidence-supported">
            <span className="evidence-icon" aria-hidden="true">
              <BookOpen size={19} strokeWidth={1.7} />
            </span>
            <div>
              <h3>Grounded in sources</h3>
              <p>Published research and medicine information, with a trail back to where they came from.</p>
            </div>
          </div>
          <div className="evidence-side evidence-hypothesis">
            <span className="evidence-icon" aria-hidden="true">
              <Lightbulb size={19} strokeWidth={1.7} />
            </span>
            <div>
              <h3>Open to exploration</h3>
              <p>New possibilities clearly marked as ideas — not presented as proven medical advice.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="vision-section" id="vision">
        <div className="vision-inner section-wrap">
          <div className="vision-copy">
            <div className="section-kicker section-kicker-light">
              <span className="section-kicker-line" aria-hidden="true" />
              <span>OUR VISION</span>
            </div>
            <h2>A healthier future is something we can think through together.</h2>
            <p>
              MEDINOVA AI is a student project with a simple ambition: help knowledge travel
              further, make research easier to explore and encourage ideas that serve people well.
            </p>
            <a className="vision-link" href="#top">
              Back to the beginning <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="vision-aside" aria-hidden="true">
            <span className="vision-aside-line" />
            <span className="vision-aside-text">KNOWLEDGE<br />WITH PURPOSE</span>
            <span className="vision-aside-mark">M.</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <a className="wordmark footer-wordmark" href="#top" aria-label="MEDINOVA AI home">
            <span className="wordmark-icon" aria-hidden="true">
              <Microscope size={18} strokeWidth={1.8} />
            </span>
            <span className="wordmark-name">MEDINOVA</span>
            <span className="wordmark-ai">AI</span>
          </a>
          <p>A student-led idea for research that reaches further.</p>
          <span className="footer-year">Healthcare · Research · Possibility</span>
        </div>
      </footer>
    </main>
  );
}
