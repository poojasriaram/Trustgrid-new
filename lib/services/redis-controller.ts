/**
 * ============================================================================
 * TRUSTGRID.AI — SUPABASE & SERVERLESS REDIS CONTROLLER
 * ============================================================================
 * Coordinates high-speed in-memory state, active visitor tracking, distributed
 * rate limiting, and conversation memory buffers between Vercel Edge & Supabase.
 * ============================================================================
 */

import { getRedisClient, RedisHealthStatus } from '@/lib/redis'

const KEY_PREFIX = 'tg:'
const DEFAULT_TTL_SECONDS = 86400 // 24 Hours

export class RedisController {
  /**
   * Caches session telemetry or visitor context in Redis
   */
  static async cacheSession(
    sessionId: string,
    data: Record<string, any>,
    ttlSeconds: number = DEFAULT_TTL_SECONDS
  ): Promise<boolean> {
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) return false

      const key = `${KEY_PREFIX}session:${sessionId}`
      await redis.set(key, JSON.stringify(data), { EX: ttlSeconds })
      return true
    } catch (err) {
      console.warn('[Redis Controller] cacheSession warning:', err)
      return false
    }
  }

  /**
   * Retrieves cached session state from Redis
   */
  static async getSession(sessionId: string): Promise<Record<string, any> | null> {
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) return null

      const key = `${KEY_PREFIX}session:${sessionId}`
      const val = await redis.get(key)
      return val ? JSON.parse(val) : null
    } catch {
      return null
    }
  }

  /**
   * Tracks an active real-time visitor with a rolling 5-minute heartbeat
   */
  static async registerVisitorHeartbeat(visitorId: string): Promise<void> {
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) return

      const setKey = `${KEY_PREFIX}active_visitors`
      const now = Date.now()
      // Use sorted set with timestamp as score
      await redis.zAdd(setKey, [{ score: now, value: visitorId }])
      // Prune visitors inactive for > 5 minutes
      const fiveMinAgo = now - 300000
      await redis.zRemRangeByScore(setKey, 0, fiveMinAgo)
    } catch {
      // Safe fallback
    }
  }

  /**
   * Returns estimated count of concurrent active visitors
   */
  static async getActiveVisitorCount(): Promise<number> {
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) return 1

      const setKey = `${KEY_PREFIX}active_visitors`
      const fiveMinAgo = Date.now() - 300000
      const count = await redis.zCount(setKey, fiveMinAgo, '+inf')
      return Math.max(1, count)
    } catch {
      return 1
    }
  }

  /**
   * Distributed rate limit token check
   */
  static async checkRateLimit(
    identifier: string,
    limit: number = 60,
    windowSec: number = 60
  ): Promise<{ allowed: boolean; remaining: number; current: number }> {
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) {
        return { allowed: true, remaining: limit - 1, current: 1 }
      }

      const key = `${KEY_PREFIX}rl:${identifier}`
      const current = await redis.incr(key)
      if (current === 1) {
        await redis.expire(key, windowSec)
      }

      const allowed = current <= limit
      const remaining = Math.max(0, limit - current)
      return { allowed, remaining, current }
    } catch {
      return { allowed: true, remaining: limit - 1, current: 1 }
    }
  }

  /**
   * Returns current Redis health, latency, and status
   */
  static async getHealth(): Promise<RedisHealthStatus> {
    const start = Date.now()
    try {
      const redis = await getRedisClient()
      if (!redis || !redis.isOpen) {
        return {
          status: 'fallback',
          message: 'Redis offline or fallback mode active. In-memory storage engaged.',
          lastChecked: new Date().toISOString()
        }
      }

      await redis.ping()
      return {
        status: 'connected',
        latencyMs: Date.now() - start,
        message: 'Redis Cloud operational with low-latency connection',
        lastChecked: new Date().toISOString()
      }
    } catch (err: any) {
      return {
        status: 'error',
        latencyMs: Date.now() - start,
        message: err?.message || 'Redis connection error',
        lastChecked: new Date().toISOString()
      }
    }
  }
}
