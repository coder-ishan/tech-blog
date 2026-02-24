import { getSortedPostsData } from '@/lib/posts';
import BlogPostCard from '@/components/BlogPostCard';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
      <p className="post-nav" style={{ marginBottom: '1rem' }}>
        <span className="prompt">&gt;</span> ls
      </p>
      <h1
        className="text-3xl sm:text-4xl font-bold mb-8 terminal-cursor"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-heading)',
          letterSpacing: 'var(--letter-spacing-heading)',
          lineHeight: 'var(--line-height-heading)',
        }}
      >
        Blog
      </h1>
      <div className="space-y-4">
        {allPostsData.map(({ id, date, title, excerpt, readTime }, index) => (
          <div
            key={id}
            className={`fade-in-up stagger-${Math.min(index + 1, 6)}`}
          >
            <BlogPostCard
              id={id}
              date={date}
              title={title}
              excerpt={excerpt}
              readTime={readTime}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
