export type Blog = {
  id: string;
  title: string;
  content: string;
  author: string;
  publishedAt: string;
  tags: string[];
  views: string;
  file: string;
};

export type CreateBlogInput = {
  id: string;
  title: string;
  content: string;
  author: string;
  tags: string[];
  file?: File;
};
