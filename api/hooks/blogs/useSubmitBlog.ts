import type { Blog, SubmitBlogParams } from '@api';
import { submitBlog } from '@api';
import type { TkError } from '@http';
import { toBase64 } from '@utils';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '../queryKeys';
import type { HooksParams } from '../utils';

export function useSubmitBlog({ onSuccess }: HooksParams) {
  const queryClient = useQueryClient();

  return useMutation<{ message: string; blogId: string }, TkError, SubmitBlogParams>({
    mutationFn: submitBlog,
    onSuccess: async (res, data) => {
      const queryKey = queryKeys.getBlogs;
      const fileBase64 = await toBase64(data.blog?.file || null);

      queryClient.setQueryData<Blog[]>(queryKey, (oldDate) => {
        if (!oldDate) return oldDate;

        return [
          ...oldDate,
          {
            ...data.blog,
            id: res.blogId,
            publishedAt: new Date().toISOString(),
            views: '0',
            file: fileBase64,
          },
        ];
      });

      onSuccess(res, data);
    },
  });
}
