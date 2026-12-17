import {
  Database,
  LayoutGrid,
  Palette,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { TechLogo } from '../components/TechLogos.jsx';
import { SKILL_CATEGORIES } from '../data/skills.js';

const CATEGORY_ICONS = {
  layout: LayoutGrid,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  wrench: Wrench,
  palette: Palette,
};

/** Tech Stack section with approved category cards and semantic skill lists. */
function Skills({ categories = SKILL_CATEGORIES }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionTitle
          eyebrow="[ 02 // STACK ]"
          title="Tech Stack"
          lead="Technologies and tools I use to design, build, and ship full-stack web applications."
          titleId="skills-heading"
        />

        <div className="skills-grid">
          {categories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.iconKey] ?? LayoutGrid;
            const items = Array.isArray(category.items) ? category.items : [];

            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card-header">
                  <span className="skill-card-icon" aria-hidden="true">
                    <CategoryIcon size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="skill-card-title">{category.title}</h3>
                </div>

                {items.length > 0 ? (
                  <ul
                    className="skill-list"
                    aria-label={`${category.title} technologies`}
                  >
                    {items.map((item) => (
                      <li key={item} className="skill-badge">
                        <span className="skill-badge-logo" aria-hidden="true">
                          <TechLogo name={item} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
