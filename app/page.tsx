import { SignalText } from "./components/lettering";
import Projects from "./components/projects";
import Contact from './components/contact';
import About from "./components/about";
import Navigation from "./components/navigation";
import {siteIcon} from './site-icon';
import Assembly from "./components/assembly";

export default function Home() {
  return (
    <>
      <a className="skip" href="#intro">
        Skip to content
      </a>
      <main>
        <section id="home" className="cover">
          <Navigation icon={siteIcon} />
          <div className="hero shell" id="intro" tabIndex={-1}>
            <div className="intro">
              <h1>
                <span className="sr-only">Building ideas. Solving problems. With AI.</span>
                <span aria-hidden="true">
                  <SignalText text="Building ideas." />
                  <SignalText text="Solving problems." />
                  <SignalText text="With AI." variant="accent" />
                </span>
              </h1>
              <p className="summary">
                Engineering experience. Creative thinking.
                <br />
                Intelligent applications.
              </p>
              <div className="actions flex flex-wrap gap-3">
                <a className="primary" href="#projects">
                  Explore Projects <span aria-hidden="true">→</span>
                </a>
                <a className="secondary" href="#about">
                  About Me
                </a>
              </div>
            </div>
            <Assembly />
          </div>
          <div className="legend shell">
            <div className="disciplines">
              <span>Engineering</span><i aria-hidden="true">/</i>
              <span>Data</span><i aria-hidden="true">/</i>
              <span>Intelligent Applications</span>
            </div>
            <a href="#projects" aria-label="Scroll to Projects">
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <div className="shell">
          <About />
          <Projects />
          <Contact enabled={process.env.VERCEL_ENV === 'production' && Boolean(process.env.FORMSUBMIT_RECIPIENT?.trim())} />
        </div>
      </main>
    </>
  );
}
