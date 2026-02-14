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
      className="block mb-8 p-6 hover:opacity-90"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--border-radius)',
        border: `var(--border-width) solid var(--color-border)`,
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <h2
        className="text-2xl font-bold mb-2"
        style={{
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-heading)',
        }}
      >
        {title}
      </h2>
      <div
        className="flex items-center mb-2"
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
        style={{
          color: 'var(--color-text-secondary)',
          fontFamily: 'var(--font-body)',
        }}
      >
        {excerpt}
      </p>
    </Link>
  );
};

export default BlogPostCard;
