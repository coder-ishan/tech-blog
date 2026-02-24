import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export interface PostData {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  content?: string;
}

export function getSortedPostsData(): PostData[] {
  // Get file names under /posts
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      // Remove ".md" from file name to get id

      // Read markdown file as string
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Use gray-matter to parse the post metadata section
      const matterResult = matter(fileContents);

      // Combine the data with the id
      return {
        id: matterResult.data.id,
        title: matterResult.data.title,
        date: matterResult.data.date,
        excerpt: matterResult.data.excerpt,
        readTime: matterResult.data.readTime || '5 min read',
      };
    });

  // Sort posts by id descending (higher id = newer = top)
  return allPostsData.sort((a, b) => Number(b.id) - Number(a.id));
}

export function getPostData(id: string): PostData {
  const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));

  for (const fileName of fileNames) {
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    if (String(matterResult.data.id) === id) {
      return {
        id,
        content: matterResult.content,
        title: matterResult.data.title,
        date: matterResult.data.date,
        excerpt: matterResult.data.excerpt,
        readTime: matterResult.data.readTime || '5 min read',
      };
    }
  }

  throw new Error(`Post with id "${id}" not found`);
}
