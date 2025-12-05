import type { Tag } from '@api';
import { getTags } from '@api';
import type { TkError } from '@http';

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '../queryKeys';

export function useTags() {
  const queryKey = queryKeys.getTags;

  return useQuery<Tag[], TkError>({
    queryKey,
    queryFn: getTags,
  });
}
