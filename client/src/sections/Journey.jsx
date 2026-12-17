import { useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import { JOURNEY_MILESTONES } from '../data/journey.js';

/**
 * Interactive Milestone Switcher for the Development Journey section.
 */
function Journey({ milestones = JOURNEY_MILESTONES }) {
  const items = Array.isArray(milestones) ? milestones : [];
  const defaultMilestone = items.find((item) => item.isCurrent) || items[items.length - 1] || items[0];
  const [activeId, setActiveId] = useState(defaultMilestone ? defaultMilestone.id : '');

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeMilestone = items[activeIndex] || null;

  return (
    <section id="journey" className="section" aria-labelledby="journey-heading">
      <div className="container">
        <SectionTitle
          eyebrow="[ 05 // JOURNEY ]"
          title="Development Journey"
          lead="Learning milestones, technical focus areas, and goals shaping my growth as a full-stack developer."
          titleId="journey-heading"
        />

        {items.length > 0 && activeMilestone ? (
          <div className="journey-switcher">
            <div className="journey-tabs" role="tablist" aria-label="Development journey phases">
              {items.map((milestone, index) => {
                const isSelected = milestone.id === activeMilestone.id;
                const stepNumber = String(index + 1).padStart(2, '0');
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    role="tab"
                    id={`journey-tab-${milestone.id}`}
                    aria-selected={isSelected}
                    aria-controls={`journey-panel-${milestone.id}`}
                    className={`journey-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setActiveId(milestone.id)}
                  >
                    <span className="journey-tab-index" aria-hidden="true">
                      {stepNumber}
                    </span>
                    <span className="journey-tab-label">{milestone.period}</span>
                    {milestone.isCurrent ? (
                      <span className="journey-tab-dot" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`journey-panel-${activeMilestone.id}`}
              aria-labelledby={`journey-tab-${activeMilestone.id}`}
              className="journey-panel spotlight-card"
            >
              <div className="journey-meta">
                <span
                  className={`journey-badge${activeMilestone.isCurrent ? ' journey-badge-present' : ''}`}
                >
                  {activeMilestone.isCurrent ? (
                    <span className="journey-present-dot" aria-hidden="true" />
                  ) : null}
                  {activeMilestone.period}
                </span>
                <span className="journey-category">{activeMilestone.category}</span>
              </div>

              <h3 className="journey-title">{activeMilestone.title}</h3>
              <p className="journey-summary">{activeMilestone.summary}</p>

              {Array.isArray(activeMilestone.techs) && activeMilestone.techs.length > 0 ? (
                <ul className="journey-tech-list" aria-label="Technologies applied in this phase">
                  {activeMilestone.techs.map((tech) => (
                    <li key={tech} className="journey-tech-badge">
                      {tech}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Journey;
