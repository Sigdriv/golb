import { get } from '@http';

import type { Blog } from './types';
import { urls } from '../urls';

export async function getBlogs(): Promise<Blog[]> {
  const { blogs } = await get<{ blogs: Blog[] }>({ url: urls.blogs });

  return blogs;
}

export interface GetBlogParams {
  id: string;
}

export function getBlog({ id }: GetBlogParams): Promise<Blog> {
  return get({ url: urls.blog(id) });
}
