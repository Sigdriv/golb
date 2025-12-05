import { post } from '@http';

import { urls } from '../urls';

export interface StatisticsParams {
  blogId: string;
  userId: string;
}

export function uploadStatistics({ blogId, userId }: StatisticsParams) {
  return post({ url: urls.statistics(blogId), body: { userId } });
}
