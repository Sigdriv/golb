import type { CreateBlogInput } from '@api';

export const INITIAL_BLOG: CreateBlogInput = {
  id: new Date().toISOString(),
  title: '',
  content: '',
  author: '',
  tags: [],
};
