import { afterEach, beforeAll, expect, it, vi } from 'vitest';
import { randomUUID } from 'node:crypto';
import { db } from '../src/lib/db';
import { DEMO_ADMIN } from '../src/lib/seed';
import { mediaList, mediaPreview, mediaTopics, recordMediaView } from '../src/lib/media-service';

beforeAll(async () => {
  await db();
});
afterEach(() => vi.restoreAllMocks());

it('serves six home slots and topics within seven queries, without five unused view counts', async () => {
  const database = await db();
  const query = vi.spyOn(database, 'query');
  await Promise.all([
    mediaPreview({ home: true, limit: 5 }),
    mediaPreview({ limit: 6 }),
    mediaPreview({ breaking: true, limit: 3 }),
    mediaPreview({ channel: 'cases', limit: 3 }),
    mediaPreview({ channel: 'research', limit: 3 }),
    mediaPreview({ popular: true, limit: 4 }),
    mediaTopics(),
  ]);
  expect(query).toHaveBeenCalledTimes(7);
  expect(query.mock.calls.filter(([sql]) => sql.includes('media_views'))).toHaveLength(1);
});

it('previews match list ordering, stay bounded and omit bodies and unused counts', async () => {
  for (const options of [{ home: true }, { channel: 'cases' as const }, { popular: true }]) {
    const preview = await mediaPreview({ ...options, limit: 3 });
    const listing = await mediaList({ ...options, limit: 3 });
    expect(preview.rows.map((p) => p.id)).toEqual(listing.rows.map((p) => p.id));
    expect(preview.rows.length).toBeLessThanOrEqual(3);
    for (const post of preview.rows) {
      expect(post.body).toBe('');
      expect(post).not.toHaveProperty('verification_note');
      if (!('popular' in options)) expect(post).not.toHaveProperty('views');
    }
  }
  expect((await mediaPreview({ limit: Infinity })).rows.length).toBeLessThanOrEqual(4);
  expect((await mediaList({ page: NaN, limit: NaN })).page).toBe(1);
});

it('does not cache revoked or future content and preserves literal wildcard search', async () => {
  const database = await db();
  const id = randomUUID();
  await database.query(
    "INSERT INTO media_posts(id,slug,channel,title,owner_id,status,published_at,body,verification_note) VALUES($1,$2,'insights','perf_100%',$3,'scheduled',now()+interval '1 hour','private body','private evidence')",
    [id, 'perf-' + id, DEMO_ADMIN],
  );
  expect((await mediaPreview({ q: 'perf_100%' })).rows).toEqual([]);
  await database.query(
    "UPDATE media_posts SET published_at=now()-interval '1 second' WHERE id=$1",
    [id],
  );
  expect((await mediaPreview({ q: 'perf_100%' })).rows.map((p) => p.id)).toEqual([id]);
  await recordMediaView(id, 'performance-visitor');
  expect((await mediaPreview({ q: 'perf_100%', popular: true })).rows[0].views).toBe(1);
  await database.query('UPDATE media_posts SET deleted_at=now() WHERE id=$1', [id]);
  expect((await mediaPreview({ q: 'perf_100%' })).rows).toEqual([]);
});
