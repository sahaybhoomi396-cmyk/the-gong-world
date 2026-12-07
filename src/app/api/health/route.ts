import { NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  if (!redisUrl || !redisToken) {
    return NextResponse.json({
      databaseConnected: false,
      mode: 'local-json-fallback',
      message: 'Upstash Redis env vars (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) are not set on this deployment.',
      blobConnected: blobConfigured,
    });
  }

  try {
    const redis = new Redis({ url: redisUrl, token: redisToken });
    const pong = await redis.ping();
    const products = await redis.get<unknown[]>('products');
    return NextResponse.json({
      databaseConnected: true,
      mode: 'upstash-redis',
      ping: pong,
      storedProductCount: Array.isArray(products) ? products.length : 0,
      blobConnected: blobConfigured,
    });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        databaseConnected: false,
        mode: 'upstash-redis-error',
        error: err instanceof Error ? err.message : 'Failed to reach Upstash Redis',
        blobConnected: blobConfigured,
      },
      { status: 500 }
    );
  }
}
