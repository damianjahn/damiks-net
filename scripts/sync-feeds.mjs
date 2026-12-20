#!/usr/bin/env node
/**
 * Optional feed sync for damiks.net.
 *
 * Reads THREADS_ACCESS_TOKEN and/or STRAVA_CLIENT_ID + STRAVA_CLIENT_SECRET +
 * STRAVA_REFRESH_TOKEN from the environment. If none of those secrets are set,
 * the script exits 0 and leaves src/data/feeds.json untouched.
 *
 * Privacy:
 * - Strava activities marked private, or with visibility "only_me", are skipped.
 * - GPS polylines, start/end coordinates, and other location fields are never saved.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FEEDS_PATH = join(ROOT, 'src/data/feeds.json');

const threadsToken = process.env.THREADS_ACCESS_TOKEN?.trim();
const stravaClientId = process.env.STRAVA_CLIENT_ID?.trim();
const stravaClientSecret = process.env.STRAVA_CLIENT_SECRET?.trim();
const stravaRefreshToken = process.env.STRAVA_REFRESH_TOKEN?.trim();
const stravaConfigured = Boolean(stravaClientId && stravaClientSecret && stravaRefreshToken);

const log = (message) => {
  console.log(`[sync-feeds] ${message}`);
};

async function readFeeds() {
  const raw = await readFile(FEEDS_PATH, 'utf8');
  return JSON.parse(raw);
}

async function fetchThreads() {
  const url = new URL('https://graph.threads.net/v1.0/me/threads');
  url.searchParams.set('fields', 'id,text,timestamp,permalink,media_type');
  url.searchParams.set('limit', '3');
  url.searchParams.set('access_token', threadsToken);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Threads API returned ${response.status}`);
  }

  const payload = await response.json();
  const posts = Array.isArray(payload.data) ? payload.data : [];

  return posts.slice(0, 3).map((post) => ({
    id: String(post.id ?? ''),
    text: typeof post.text === 'string' ? post.text : '',
    timestamp: post.timestamp ?? '',
    permalink: post.permalink ?? '',
    mediaType: post.media_type ?? '',
  }));
}

async function refreshStravaToken() {
  const body = new URLSearchParams({
    client_id: stravaClientId,
    client_secret: stravaClientSecret,
    grant_type: 'refresh_token',
    refresh_token: stravaRefreshToken,
  });

  const response = await fetch('https://www.strava.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok) {
    throw new Error(`Strava token refresh returned ${response.status}`);
  }

  const payload = await response.json();
  if (!payload.access_token) {
    throw new Error('Strava token refresh did not return an access token');
  }

  return payload.access_token;
}

function isPublicActivity(activity) {
  if (activity?.private === true) return false;
  if (activity?.visibility === 'only_me') return false;
  return true;
}

function sanitizeActivity(activity) {
  const id = Number(activity.id);
  return {
    id,
    name: typeof activity.name === 'string' ? activity.name : 'Activity',
    type: activity.sport_type || activity.type || 'Workout',
    distanceMeters: Number(activity.distance) || 0,
    durationSeconds: Number(activity.moving_time || activity.elapsed_time) || 0,
    date: activity.start_date_local || activity.start_date || '',
    url: Number.isFinite(id) ? `https://www.strava.com/activities/${id}` : 'https://www.strava.com/athletes/203557769',
  };
}

async function fetchStrava() {
  const accessToken = await refreshStravaToken();
  const url = new URL('https://www.strava.com/api/v3/athlete/activities');
  url.searchParams.set('per_page', '5');

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error(`Strava activities request returned ${response.status}`);
  }

  const activities = await response.json();
  if (!Array.isArray(activities)) {
    throw new Error('Strava activities response was not a list');
  }

  return activities.filter(isPublicActivity).slice(0, 3).map(sanitizeActivity);
}

async function main() {
  if (!threadsToken && !stravaConfigured) {
    log('No Threads or Strava secrets configured; leaving feeds.json unchanged.');
    return;
  }

  const feeds = await readFeeds();
  let changed = false;
  const errors = [];

  if (threadsToken) {
    try {
      feeds.threads = await fetchThreads();
      changed = true;
      log(`Synced ${feeds.threads.length} Threads post(s).`);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  } else {
    log('THREADS_ACCESS_TOKEN is not set; skipping Threads.');
  }

  if (stravaConfigured) {
    try {
      feeds.strava = await fetchStrava();
      changed = true;
      log(`Synced ${feeds.strava.length} public Strava activit${feeds.strava.length === 1 ? 'y' : 'ies'}.`);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  } else {
    log('Strava secrets are incomplete; skipping Strava.');
  }

  if (changed) {
    feeds.updatedAt = new Date().toISOString();
    await writeFile(FEEDS_PATH, `${JSON.stringify(feeds, null, 2)}\n`);
    log('Wrote src/data/feeds.json.');
  }

  if (errors.length > 0) {
    for (const error of errors) {
      console.error(`[sync-feeds] ${error}`);
    }
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`[sync-feeds] ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
