export const urls = {
  blogs: '/api/blogs',
  blog: (id: string) => `/api/blogs/${id}`,
} as const;
