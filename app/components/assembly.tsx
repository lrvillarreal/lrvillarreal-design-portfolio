import Image from "next/image";
export default function Assembly() {
  return (
    <figure
      className="assembly"
      aria-label="A friendly ivory robot placing a construction brick on a miniature pavilion."
    >
      <div className="scene" aria-hidden="true">
        {["workbench", "cap", "cone", "arm"].map((name) => (
          <Image
            key={name}
            className={name}
            src={"/" + name + ".webp"}
            alt=""
            width={1024}
            height={1024}
            preload
            unoptimized
          />
        ))}
        <svg className="network" viewBox="0 0 1024 1024" fill="none">
          <path id="assembly-route" d="M674 272V211L769 162L824 190V403" pathLength="100" />
          <path d="M769 162V118" />
          <use href="#assembly-route" className="assembly-beam" />
          {[
            [674, 211],
            [769, 162],
            [824, 190],
            [769, 118],
          ].map(([cx, cy]) => (
            <circle key={cy} cx={cx} cy={cy} r="3.3" />
          ))}
        </svg>
      </div>
      <div className="art-label">
        <span className="signal" />
        Assembly study
      </div>
      <span className="registration tl" />
      <span className="registration tr" />
      <span className="registration bl" />
      <span className="registration br" />
      <figcaption>
        <b>FIG. 01</b>
        <span>/</span>The Builder
      </figcaption>
    </figure>
  );
}
