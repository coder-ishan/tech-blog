import Link from 'next/link';

type BlogPostCardProps = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
};

const BlogPostCard = ({ id, title, date, excerpt, readTime }: BlogPostCardProps) => {
  return (
    <Link
      href={`/posts/${id}`}
      className="block p-8 hover:opacity-90 transition-all"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--border-radius)',
        border: `var(--border-width) solid var(--color-border)`,
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <h2
        className="text-3xl font-bold mb-3"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-heading)',
          letterSpacing: 'var(--letter-spacing-heading)',
          lineHeight: 'var(--line-height-heading)',
        }}
      >
        {title}
      </h2>
      <div
        className="flex items-center mb-4 text-sm"
        style={{
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-ui)',
        }}
      >
        <span>{new Date(date).toLocaleDateString()}</span>
        <span className="mx-2">&middot;</span>
        <span>{readTime}</span>
      </div>
      <p
        className="text-base leading-relaxed"
        style={{
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-body)',
          lineHeight: 'var(--line-height-body)',
        }}
      >
        {excerpt}
      </p>
    </Link>
  );
};

export default BlogPostCard;
