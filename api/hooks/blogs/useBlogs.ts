import type { Blog } from '@api';
import { getBlogs } from '@api';
import type { TkError } from '@http';

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '../queryKeys';

export function useBlogs() {
  const queryKey = queryKeys.getBlogs;

  return useQuery<Blog[], TkError>({
    queryFn: getBlogs,
    queryKey,
  });
}
