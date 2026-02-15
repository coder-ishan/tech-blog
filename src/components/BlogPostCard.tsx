import Link from 'next/link';

type BlogPostCardProps = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
};

const BlogPostCard = ({ id, title, date, excerpt, readTime }: BlogPostCardProps) => {
  // Format date to YYYY-MM-DD
  const formattedDate = new Date(date).toISOString().split('T')[0];

  // Generate divider based on screen width (using a long default)
  const divider = '─'.repeat(60);

  return (
    <Link href={`/posts/${id}`} className="terminal-prompt-card">
      <div className="prompt-line">
        <span className="prompt">&gt;</span>
        <span className="title">{title}</span>
        <span className="metadata">
          <span className="badge">[{formattedDate}]</span>
          <span className="badge">[{readTime}]</span>
        </span>
      </div>

      <div className="excerpt-line">
        <span className="tree-char">└─</span>
        <span className="excerpt-text">{excerpt}</span>
      </div>

      <div className="divider">{divider}</div>
    </Link>
  );
};

export default BlogPostCard;
