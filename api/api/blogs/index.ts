import { get, postForm, post } from '@http';

import type { Blog, CreateBlogInput } from './types';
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

export interface SubmitBlogParams {
  blog: CreateBlogInput;
}

export async function submitBlog({
  blog,
}: SubmitBlogParams): Promise<{ message: string; blogId: string }> {
  const { blogId } = await post<{ blogId: string }>({
    url: urls.submitBlog,
    body: { ...blog, file: undefined },
  });

  if (blog.file) {
    const formData = new FormData();

    formData.append('file', blog.file);

    await postForm({ url: urls.blogFile(blogId), body: formData });
  }

  return { message: 'Blog submitted successfully', blogId };
}
