import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Monitor,
  Server,
} from 'lucide-react';

const ABOUT_DATA = {
  eyebrow: '[ 01 // ABOUT ]',
  title: 'Web experiences that look good and work well.',
  intro:
    'Frontend & Full-Stack Developer from Cavite, Philippines, focused on engaging digital solutions.',
  terminal: {
    filename: 'about.sh',
    prompt: '~/portfolio $',
    entries: [
      {
        command: 'whoami',
        output: 'Frontend & Full-Stack Developer from Cavite, Philippines',
      },
      {
        command: 'cat what-i-do.txt',
        output:
          'I love creating beautiful, functional web experiences that make a difference. My goal is to combine technical expertise with creative design to build engaging digital solutions.',
      },
      {
        command: 'cat stack.txt',
        output: 'PostgreSQL · Express · React · Node.js',
      },
    ],
  },
  availability: {
    filename: 'availability.json',
    rows: [
      { label: 'Status', value: 'Open for projects', isStatus: true },
      { label: 'Based in', value: 'Cavite, Philippines' },
      { label: 'Stack', value: 'PERN' },
      { label: 'Education', value: 'Cavite State University–Tanza' },
    ],
  },
  services: {
    eyebrow: '01.1 // SERVICES',
    title: 'What I can build for you',
    items: [
      {
        id: 'responsive',
        title: 'Responsive websites',
        description:
          'Clean, adaptive layouts crafted to look sharp and work smoothly across desktop and mobile.',
        chips: ['Landing pages', 'Portfolios'],
        icon: Monitor,
      },
      {
        id: 'frontend',
        title: 'Frontend interfaces',
        description:
          'Interactive user interfaces pairing creative design with structured, maintainable React components.',
        chips: ['React', 'UI design'],
        icon: Layout,
      },
      {
        id: 'fullstack',
        title: 'Full-stack web apps',
        description:
          'End-to-end web applications powered by relational data, structured APIs, and modern JavaScript.',
        chips: ['PostgreSQL', 'Express', 'Node.js'],
        icon: Layers,
      },
    ],
  },
  pern: {
    title: 'Built with the PERN stack',
    items: [
      { name: 'PostgreSQL', role: 'database', icon: Database },
      { name: 'Express.js', role: 'API', icon: Server },
      { name: 'React', role: 'interface', icon: Code2 },
      { name: 'Node.js', role: 'server', icon: Cpu },
    ],
  },
  process: {
    eyebrow: '01.2 // PROCESS',
    title: "How we'll work together",
    steps: [
      {
        step: '01',
        title: 'Discuss',
        description: 'Align on your goals, audience, and core requirements.',
        active: true,
      },
      {
        step: '02',
        title: 'Design',
        description: 'Shape a clean, purposeful interface and component structure.',
        active: false,
      },
      {
        step: '03',
        title: 'Build',
        description: 'Develop the frontend and full-stack features with clean code.',
        active: false,
      },
      {
        step: '04',
        title: 'Launch',
        description: 'Test responsiveness, polish details, and ship with confidence.',
        active: false,
      },
    ],
  },
  cta: {
    title: 'Have a project in mind?',
    description:
      "Let's combine technical expertise with creative design to build an engaging digital solution.",
    buttonLabel: "Let's talk",
    href: '#contact',
  },
};

function About({ data = ABOUT_DATA }) {
  return (
    <section
      id="about"
      className="section about-section"
      aria-labelledby="about-heading"
    >
      <div className="about-grid-bg" aria-hidden="true" />

      <div className="container about-container">
        <div className="about-header">
          <p className="about-eyebrow">{data.eyebrow}</p>
          <h2 id="about-heading" className="about-title">
            {data.title}
          </h2>
          <p className="about-intro">{data.intro}</p>
        </div>

        <div className="about-hero-row">
          <div className="about-terminal" aria-label="Developer introduction terminal">
            <div className="about-panel-bar">
              <div className="about-window-dots" aria-hidden="true">
                <span className="about-dot about-dot-red" />
                <span className="about-dot about-dot-amber" />
                <span className="about-dot about-dot-green" />
              </div>
              <span className="about-panel-filename">{data.terminal.filename}</span>
            </div>
            <div className="about-terminal-body">
              {data.terminal.entries.map((entry) => (
                <div key={entry.command} className="about-terminal-block">
                  <p className="about-terminal-cmd">
                    <span className="about-terminal-prompt">{data.terminal.prompt}</span>{' '}
                    <span>{entry.command}</span>
                  </p>
                  <p className="about-terminal-output">{entry.output}</p>
                </div>
              ))}
              <p className="about-terminal-cmd about-terminal-cmd-idle">
                <span className="about-terminal-prompt">{data.terminal.prompt}</span>{' '}
                <span className="about-cursor" aria-hidden="true" />
              </p>
            </div>
          </div>

          <div className="about-availability" aria-label="Availability details">
            <div className="about-panel-bar">
              <span className="about-panel-filename">{data.availability.filename}</span>
            </div>
            <dl className="about-dl">
              {data.availability.rows.map((row) => (
                <div key={row.label} className="about-dl-row">
                  <dt className="about-dl-term">{row.label}</dt>
                  <dd className="about-dl-desc">
                    {row.isStatus ? (
                      <span className="about-status-value">
                        <span className="about-status-dot" aria-hidden="true" />
                        {row.value}
                      </span>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="about-subblock">
          <div className="about-subblock-head">
            <p className="about-subtag">{data.services.eyebrow}</p>
            <h3 className="about-subtitle">{data.services.title}</h3>
          </div>
          <div className="about-services-grid">
            {data.services.items.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.id} className="about-service-card">
                  <div className="about-service-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <h4 className="about-service-title">{service.title}</h4>
                  <p className="about-service-desc">{service.description}</p>
                  <ul className="about-chips" aria-label={`${service.title} technologies`}>
                    {service.chips.map((chip) => (
                      <li key={chip} className="about-chip">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>

        <div className="about-subblock">
          <h3 className="about-pern-heading">{data.pern.title}</h3>
          <div className="about-pern-grid">
            {data.pern.items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.name} className="about-pern-tile">
                  <span className="about-pern-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <div className="about-pern-meta">
                    <span className="about-pern-name">{item.name}</span>
                    <span className="about-pern-role">{item.role}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="about-subblock">
          <div className="about-subblock-head">
            <p className="about-subtag">{data.process.eyebrow}</p>
            <h3 className="about-subtitle">{data.process.title}</h3>
          </div>
          <ol className="about-process-list">
            {data.process.steps.map((item) => (
              <li
                key={item.step}
                className={`about-process-step${item.active ? ' about-process-step-active' : ''}`}
              >
                <div className="about-process-node" aria-hidden="true">
                  <span className="about-process-dot" />
                </div>
                <div className="about-process-content">
                  <span className="about-process-num">{item.step}</span>
                  <h4 className="about-process-title">{item.title}</h4>
                  <p className="about-process-desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-cta-panel">
          <div className="about-cta-copy">
            <h3 className="about-cta-title">{data.cta.title}</h3>
            <p className="about-cta-desc">{data.cta.description}</p>
          </div>
          <a href={data.cta.href} className="about-cta-btn">
            <span>{data.cta.buttonLabel}</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
