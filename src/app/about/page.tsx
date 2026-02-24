export default function About() {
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
      <div className="fade-in-up stagger-1">
        <div
          className="terminal-card"
          style={{
            padding: 'var(--content-spacing)',
            border: 'var(--border-width) solid var(--color-border)',
            borderRadius: 'var(--border-radius)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <p
            style={{
              color: 'var(--color-text-secondary)',
              fontFamily: 'var(--font-body)',
              lineHeight: '1.8',
            }}
          >
            Welcome to my blog. I write about software engineering, technology, and things I find interesting.
          </p>
        </div>
      </div>
    </section>
  );
}
