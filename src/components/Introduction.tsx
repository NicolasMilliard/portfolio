import { Greeting } from "./Greeting";

export const Introduction = () => (
  <div className="introduction">
    <div className="introduction-body">
      <div className="introduction-copy">
        <Greeting />
        <p className="introduction-lead">
          I&apos;m a Senior Full Stack Engineer with ten years of experience.
        </p>
        <p className="introduction-description">
          I build products across the stack, from thoughtful interfaces to
          reliable APIs and infrastructure. I care about how things are built,
          how they work, and how they feel to use.
        </p>
      </div>
      <figure className="introduction-portrait">
        <img
          src="/images/brand/nicolas-portrait-cutout.webp"
          srcSet="/images/brand/nicolas-portrait-small-cutout.webp 320w, /images/brand/nicolas-portrait-medium-cutout.webp 480w, /images/brand/nicolas-portrait-cutout.webp 640w"
          sizes="(max-width: 40rem) 36vw, (max-width: 50rem) 208px, 280px"
          width="640"
          height="1129"
          alt="Watercolor character of Nicolas wearing black glasses, smiling with his hands in his pockets and a backpack over his shoulder."
          fetchPriority="high"
        />
      </figure>
    </div>
  </div>
);
