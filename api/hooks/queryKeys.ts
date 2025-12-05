export const queryKeys = {
  getBlogs: ['blogs'],
  getBlog: (id: string) => [`blog/${id}`],
  getAuthors: ['authors'],
  getTags: ['tags'],
} as const;
