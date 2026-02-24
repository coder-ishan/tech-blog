import { getPostData, getSortedPostsData } from '@/lib/posts';
import Markdown from 'react-markdown';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({ slug: String(post.id) }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  try {
    const post = getPostData(slug);
    return { title: post.title, description: post.excerpt };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;

  let post;
  try {
    post = getPostData(slug);
  } catch {
    notFound();
  }

  const formattedDate = new Date(post.date).toISOString().split('T')[0];

  return (
    <article className="post-page" style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
      <nav className="post-nav">
        <Link href="/" className="back-link">
          <span className="prompt">&gt;</span> cd ..
        </Link>
      </nav>

      <header className="post-header">
        <h1
          className="post-title"
          style={{
            fontFamily: 'var(--font-heading)',
            letterSpacing: 'var(--letter-spacing-heading)',
            lineHeight: 'var(--line-height-heading)',
            color: 'var(--color-text-primary)',
          }}
        >
          {post.title}
        </h1>
        <div className="post-meta">
          <span className="badge">[{formattedDate}]</span>
          <span className="badge">[{post.readTime}]</span>
        </div>
      </header>

      <div className="post-divider">{'═'.repeat(60)}</div>

      <div className="post-content">
        <Markdown>{post.content!}</Markdown>
      </div>
    </article>
  );
}
