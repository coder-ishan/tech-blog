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
      className="block mb-8 p-6 border rounded-lg hover:shadow-lg transition-shadow"
    >
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <div className="flex items-center text-gray-600 mb-2">
        <span>{new Date(date).toLocaleDateString()}</span>
        <span className="mx-2">&middot;</span>
        <span>{readTime}</span>
      </div>
      <p className="text-gray-700">{excerpt}</p>
    </Link>
  );
};

export default BlogPostCard;
