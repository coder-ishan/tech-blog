import { getSortedPostsData } from '@/lib/posts';
import BlogPostCard from '@/components/BlogPostCard';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <section style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
      <h1
        className="text-5xl font-bold mb-12"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-heading)',
          letterSpacing: 'var(--letter-spacing-heading)',
          lineHeight: 'var(--line-height-heading)',
        }}
      >
        Blog
      </h1>
      <div className="space-y-6">
        {allPostsData.map(({ id, date, title, excerpt, readTime }) => (
          <BlogPostCard
            key={id}
            id={id}
            date={date}
            title={title}
            excerpt={excerpt}
            readTime={readTime}
          />
        ))}
      </div>
    </section>
  );
}
