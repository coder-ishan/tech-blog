import { getSortedPostsData } from '@/lib/posts';
import BlogPostCard from '@/components/BlogPostCard';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <section className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <div>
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
