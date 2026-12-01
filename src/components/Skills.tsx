const domains = [
  {
    title: "Interfaces",
    description:
      "I build accessible design systems for the web and carry the same interaction patterns over to mobile.",
    tools: "TypeScript · React · Next.js · React Native",
    icon: "interfaces",
  },
  {
    title: "APIs & data",
    description:
      "I design REST APIs, model relational data and use WebSockets to keep clients in sync.",
    tools: "Node.js · NestJS · FastAPI · PostgreSQL · Redis",
    icon: "data",
  },
  {
    title: "AI & automation",
    description:
      "I connect language models to Python services, validate their output and automate the steps around them.",
    tools: "Python · Pydantic · LLMs · n8n",
    icon: "automation",
  },
  {
    title: "Testing & delivery",
    description:
      "I test service logic and browser journeys, then build and deploy containers through CI/CD.",
    tools: "Vitest · Playwright · Docker · Kubernetes",
    icon: "delivery",
  },
];

export const Skills = () => (
  <section
    id="skills"
    className="skills-spread"
    aria-labelledby="skills-heading"
  >
    <div className="section-heading">
      <h2 id="skills-heading">From interface to infrastructure</h2>
    </div>
    <ul className="skill-list">
      {domains.map(({ title, tools, description, icon }) => (
        <li key={title}>
          <div className="skill-heading">
            <img
              src={`/images/skills/${icon}.webp`}
              width="56"
              height="56"
              alt=""
            />
            <h3>{title}</h3>
          </div>
          <p>{description}</p>
          <p className="skill-tools">{tools}</p>
        </li>
      ))}
    </ul>
  </section>
);
