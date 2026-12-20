import feeds from './feeds.json';

export type ThreadPost = {
  id: string;
  text: string;
  timestamp: string;
  permalink: string;
  mediaType?: string;
};

export type StravaActivity = {
  id: number;
  name: string;
  type: string;
  distanceMeters: number;
  durationSeconds: number;
  date: string;
  url: string;
};

export type FeedData = {
  updatedAt: string | null;
  threads: ThreadPost[];
  strava: StravaActivity[];
};

export const feedData = feeds as FeedData;
