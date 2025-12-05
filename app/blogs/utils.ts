import type { Blog } from '@api';
import type { DateRange } from '@components';
import { onlyUnique } from '@utils';

export function sortBlogs(blogs: Blog[]): Blog[] {
  return blogs.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

interface FilterBlogsParams {
  blogs: Blog[];
  tags?: string[];
  uploadedAtRange?: DateRange;
}

export function filterBlogs({ blogs, tags = [], uploadedAtRange }: FilterBlogsParams): Blog[] {
  return blogs.filter((blog) => {
    const blogDate = new Date(blog.publishedAt);

    blogDate.setHours(1, 0, 0, 0);

    return (
      tags.every((tag) => blog.tags.includes(tag)) &&
      (uploadedAtRange && uploadedAtRange.start && uploadedAtRange.end
        ? blogDate.getTime() >= uploadedAtRange.start.getTime() &&
          blogDate.getTime() <= uploadedAtRange.end.getTime()
        : true)
    );
  });
}

export function getAllTags(blogs: Blog[]) {
  return onlyUnique(blogs.map((blog) => blog.tags)).map((tag) => ({ label: tag, value: tag }));
}

export function getMinAndMaxDate(blogs: Blog[]) {
  const dates = blogs.map((blog) => new Date(blog.publishedAt).getTime());

  const minDate = dates.length > 0 ? new Date(Math.min(...dates)) : null;
  const maxDate = dates.length > 0 ? new Date(Math.max(...dates)) : null;

  return { minDate, maxDate };
}
