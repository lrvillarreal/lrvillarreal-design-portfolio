import Navigation from "./components/navigation";
import Assembly from "./components/assembly";

export default function Home() {
  return (
    <>
      <a className="skip" href="#intro">
        Skip to content
      </a>
      <main>
        <section id="home" className="cover">
          <Navigation />
          <div className="hero shell" id="intro" tabIndex={-1}>
            <div className="intro">
              <p className="eyebrow flex items-center gap-3">
                <span className="orange-rule" />
                Luis Villarreal
              </p>
              <h1>
                <span className="sr-only">Building ideas. Solving problems. With AI.</span>
                <span aria-hidden="true">
                  {["Building ideas.", "Solving problems."].map((line, index) => (
                    <span className="cut-mask" key={line}><span className="cut-line" style={{ animationDelay: `${index * 100}ms` }}>{line}</span></span>
                  ))}
                  <span className="cube-line">{Array.from("With AI.", (letter, index) => (
                    <span className="letter-box" key={index} style={{ animationDelay: `${430 + index * 16}ms` }}>
                      <span className="front-face">{letter}</span><span className="side-face">{letter}</span>
                    </span>
                  ))}</span>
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
          {[
            ["projects", "Projects"],
            ["about", "About Me"],
            ["contact", "Contact"],
          ].map(([id, title], i) => (
            <section className="anchor-section" key={id} id={id} tabIndex={-1}>
              <small>0{i + 1} /</small>
              <h2>{title}</h2>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
