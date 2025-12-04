export const queryKeys = {
  getBlogs: ['blogs'],
  getBlog: (id: string) => [`blog/${id}`],
} as const;
