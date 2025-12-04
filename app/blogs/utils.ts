import type { Blog } from '@api';

export function sortBlogs(blogs: Blog[]): Blog[] {
  return blogs.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
