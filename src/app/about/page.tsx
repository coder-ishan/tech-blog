export default function About() {
  const experience = [
    {
      role: 'Software Engineer',
      company: 'Your Company',
      period: '2024 - Present',
      summary: 'Building scalable systems and shipping products.',
    },
    {
      role: 'Software Engineer Intern',
      company: 'Previous Company',
      period: '2023 - 2024',
      summary: 'Worked on backend services and infrastructure.',
    },
  ];

  const projects = [
    {
      name: 'project-one',
      description: 'A brief description of your featured open source project.',
      url: 'https://github.com/coder-ishan/project-one',
      stars: '120+',
    },
    {
      name: 'project-two',
      description: 'Another cool open source contribution or project.',
      url: 'https://github.com/coder-ishan/project-two',
      stars: '80+',
    },
    {
      name: 'project-three',
      description: 'Yet another project you want to showcase.',
      url: 'https://github.com/coder-ishan/project-three',
      stars: '50+',
    },
  ];

  const links = {
    github: 'https://github.com/coder-ishan',
    linkedin: 'https://linkedin.com/in/your-profile',
    telegram: 'https://t.me/your-handle',
  };

  return (
    <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
      <h1
        className="text-3xl sm:text-4xl font-bold mb-8 terminal-cursor"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-heading)',
          letterSpacing: 'var(--letter-spacing-heading)',
          lineHeight: 'var(--line-height-heading)',
        }}
      >
        About
      </h1>

      {/* ── whoami ── */}
      <div className="fade-in-up stagger-1 mb-6">
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginBottom: '0.5rem',
          }}
        >
          {'# whoami'}
        </div>
        <div className="space-y-1" style={{ fontFamily: 'var(--font-ui)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--color-primary)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
            <span style={{ color: 'var(--color-text-primary)' }}>
              Software engineer who likes building things that work. I write about engineering, systems, and whatever else I find interesting.
            </span>
          </div>
        </div>
      </div>

      {/* ── experience ── */}
      <div className="fade-in-up stagger-2 mb-6">
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginBottom: '0.5rem',
          }}
        >
          {'# ls ~/experience'}
        </div>
        <div className="space-y-0">
          {experience.map((exp, i) => (
            <div key={i} style={{ padding: '0.5rem 0' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
                <span style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontSize: '0.875rem' }}>{exp.role}</span>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>@ {exp.company}</span>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem', marginLeft: 'auto', flexShrink: 0 }}>[{exp.period}]</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>└─</span>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}>{exp.summary}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── open source ── */}
      <div className="fade-in-up stagger-3 mb-6">
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginBottom: '0.5rem',
          }}
        >
          {'# cat ~/projects/opensource.md'}
        </div>
        <div className="space-y-0">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-prompt-card"
              style={{ display: 'block', padding: '0.5rem 0' }}
            >
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
                <span style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontSize: '0.875rem' }}>{project.name}</span>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem', marginLeft: 'auto', flexShrink: 0 }}>[★ {project.stars}]</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>└─</span>
                <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', fontSize: '0.75rem' }}>{project.description}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* ── github ── */}
      <div className="fade-in-up stagger-4 mb-6">
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginBottom: '0.5rem',
          }}
        >
          {'# git remote -v'}
        </div>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="terminal-prompt-card"
          style={{ display: 'block', padding: '0.5rem 0' }}
        >
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
            <span style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontSize: '0.875rem' }}>github</span>
            <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>(fetch/push)</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>└─</span>
            <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>{links.github}</span>
          </div>
        </a>
      </div>

      {/* ── contact ── */}
      <div className="fade-in-up stagger-5 mb-6">
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginBottom: '0.5rem',
          }}
        >
          {'# ping --contact'}
        </div>
        <div className="space-y-0">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="terminal-prompt-card"
            style={{ display: 'block', padding: '0.5rem 0' }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', lineHeight: 1.6 }}>
              <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
              <span style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontSize: '0.875rem' }}>linkedin</span>
              <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>[professional]</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
              <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>└─</span>
              <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>{links.linkedin}</span>
            </div>
          </a>
          <a
            href={links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="terminal-prompt-card"
            style={{ display: 'block', padding: '0.5rem 0' }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', lineHeight: 1.6 }}>
              <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-ui)', fontWeight: 'bold', flexShrink: 0 }}>&gt;</span>
              <span style={{ color: 'var(--color-text-primary)', fontFamily: 'var(--font-ui)', fontSize: '0.875rem' }}>telegram</span>
              <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>[direct message]</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', lineHeight: 1.6 }}>
              <span style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-ui)', flexShrink: 0 }}>└─</span>
              <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-ui)', fontSize: '0.75rem' }}>{links.telegram}</span>
            </div>
          </a>
        </div>
      </div>

      {/* ── divider ── */}
      <div className="fade-in-up stagger-6">
        <div
          style={{
            color: 'var(--color-border)',
            opacity: 0.3,
            fontFamily: 'var(--font-ui)',
            fontSize: '0.75rem',
            lineHeight: 1,
            userSelect: 'none',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          {'─'.repeat(60)}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.75rem',
            marginTop: '0.5rem',
            opacity: 0.6,
          }}
        >
          EOF
        </div>
      </div>
    </section>
  );
}
