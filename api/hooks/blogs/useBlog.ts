import type { Blog, GetBlogParams } from '@api';
import { getBlog } from '@api';
import type { TkError } from '@http';

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '../queryKeys';

export function useBlog({ id }: GetBlogParams) {
  const queryKey = queryKeys.getBlog(id);

  return useQuery<Blog, TkError>({
    queryFn: () => getBlog({ id }),
    queryKey,
  });
}
