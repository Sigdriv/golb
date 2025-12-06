import type { Blog } from '@api';
import type { DateRange } from '@components';
import { onlyUnique } from '@utils';

interface SortBlogsParams {
  blogs: Blog[];
  sortOnTags?: boolean;
  sortOnDate?: boolean;
}

export function sortBlogs({ blogs, sortOnTags, sortOnDate }: SortBlogsParams): Blog[] {
  return blogs.sort((a, b) => {
    if (sortOnDate) {
      const dateComparison = new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

      if (dateComparison !== 0) return dateComparison;
    }

    if (sortOnTags) {
      const aTagsStr = [...a.tags].sort().join(',');
      const bTagsStr = [...b.tags].sort().join(',');

      return aTagsStr.localeCompare(bTagsStr);
    }

    return 0;
  });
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
  return onlyUnique(blogs.map((blog) => blog.tags))
    .sort()
    .map((tag) => ({ label: tag, value: tag }));
}

export function getMinAndMaxDate(blogs: Blog[]) {
  const dates = blogs.map((blog) => new Date(blog.publishedAt).getTime());

  const minDate = dates.length > 0 ? new Date(Math.min(...dates)) : null;
  const maxDate = dates.length > 0 ? new Date(Math.max(...dates)) : null;

  return { minDate, maxDate };
}
