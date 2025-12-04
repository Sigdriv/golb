import { get } from '@http';
import { urls } from '../urls';
import { Blog } from './types';

export function getBlogs(): Promise<Blog[]> {
  return get({ url: urls.blogs });
}
