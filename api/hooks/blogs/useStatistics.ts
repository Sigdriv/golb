import type { StatisticsParams } from '@api';
import { uploadStatistics } from '@api';
import type { TkError } from '@http';

import { useMutation } from '@tanstack/react-query';

import type { HooksParams } from '../utils';

export function useStatistics({ onSuccess }: HooksParams<{ message: string }, StatisticsParams>) {
  return useMutation<{ message: string }, TkError, StatisticsParams>({
    mutationFn: uploadStatistics,
    onSuccess,
  });
}
