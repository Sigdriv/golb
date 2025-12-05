export const urls = {
  blogs: '/api/blogs',
  blog: (id: string) => `/api/blogs/${id}`,
  authors: '/api/authors',
  tags: '/api/tags',
  statistics: (blogId: string) => `/api/statistics/${blogId}`,
  submitBlog: '/api/blogs',
  blogFile: (blogId: string) => `/api/blogs/${blogId}/file`,
} as const;
