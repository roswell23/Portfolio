import SectionTitle from '../components/SectionTitle.jsx';
import { TechLogo } from '../components/TechLogos.jsx';

const CORE_STACK = [
  { name: 'HTML5', logoName: 'HTML5', label: 'HTML5' },
  { name: 'CSS3', logoName: 'CSS3', label: 'CSS3' },
  { name: 'JavaScript', logoName: 'JavaScript', label: 'JavaScript' },
  { name: 'React', logoName: 'React', label: 'React' },
  { name: 'Responsive Web Design', logoName: 'Responsive Web Design', label: 'Responsive Web Design' },
  { name: 'Node.js', logoName: 'Node.js', label: 'Node.js' },
  { name: 'Express.js', logoName: 'Express.js', label: 'Express.js' },
  { name: 'REST API Development', logoName: 'REST API Development', label: 'REST API' },
  { name: 'PostgreSQL', logoName: 'PostgreSQL', label: 'PostgreSQL' },
  { name: 'Prisma ORM', logoName: 'Prisma ORM', label: 'Prisma ORM' },
];

const SECURITY_TOOLING_DESIGN = [
  { name: 'JWT', logoName: 'JWT', label: 'JWT' },
  { name: 'Argon2', logoName: 'Argon2', label: 'Argon2' },
  { name: 'CORS', logoName: 'CORS', label: 'CORS' },
  { name: 'Authentication and Authorization', logoName: 'Authentication and Authorization', label: 'Auth & Authz' },
  { name: 'Git', logoName: 'Git', label: 'Git' },
  { name: 'GitHub', logoName: 'GitHub', label: 'GitHub' },
  { name: 'VS Code', logoName: 'VS Code', label: 'VS Code' },
  { name: 'Postman', logoName: 'Postman', label: 'Postman' },
  { name: 'Figma', logoName: 'Figma', label: 'Figma' },
  { name: 'UI/UX Design', logoName: 'UI/UX Design', label: 'UI/UX Design' },
];

function SkillMarqueeRow({ id, label, items, direction }) {
  return (
    <div className="skills-marquee-row">
      <p className="skills-marquee-label">{label}</p>
      <div
        className="skills-marquee"
        role="region"
        aria-label={label}
      >
        <div className={`skills-marquee-track skills-marquee-track--${direction}`}>
          {[false, true].map((isDuplicate) => (
            <ul
              key={isDuplicate ? `${id}-duplicate` : `${id}-original`}
              className="skills-marquee-group"
              aria-hidden={isDuplicate ? 'true' : undefined}
            >
              {items.map((item) => (
                <li key={`${id}-${item.name}`} className="skills-logo-card">
                  <span className="skills-logo-icon" aria-hidden="true">
                    <TechLogo name={item.logoName} />
                  </span>
                  <span className="skills-logo-label">{item.label}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Tech Stack section with two opposite-direction infinite logo marquees. */
function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionTitle
          eyebrow="[ 02 // STACK ]"
          title="Tech Stack"
          lead="Technologies and tools I use to design, build, and ship full-stack web applications."
          titleId="skills-heading"
        />

        <div className="skills-marquees">
          <SkillMarqueeRow
            id="core"
            label="CORE STACK"
            items={CORE_STACK}
            direction="left"
          />
          <SkillMarqueeRow
            id="security-tooling-design"
            label="SECURITY, TOOLING & DESIGN"
            items={SECURITY_TOOLING_DESIGN}
            direction="right"
          />
        </div>
      </div>
    </section>
  );
}

export default Skills;
