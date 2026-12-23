import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { redis } from './storage'

const COOKIE_NAME = 'sl_admin'
const SESSION_SECONDS = 60 * 60 * 8
const LOGIN_WINDOW_SECONDS = 15 * 60
const MAX_LOGIN_ATTEMPTS = 8

export const isAdminConfigured = () => Boolean(process.env.ADMIN_PASSWORD)

// Deriving the signing key from the password means changing ADMIN_PASSWORD revokes every session.
function signingKey() {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return null
  return createHash('sha256').update(`submerged-light-session:${password}`).digest()
}

function sign(payload: string, key: Buffer) {
  return createHmac('sha256', key).update(payload).digest('base64url')
}

function safeEqual(a: string, b: string) {
  const left = createHash('sha256').update(a).digest()
  const right = createHash('sha256').update(b).digest()
  return timingSafeEqual(left, right)
}

export function verifyPassword(input: string) {
  const password = process.env.ADMIN_PASSWORD
  if (!password || !input) return false
  return safeEqual(input, password)
}

export async function createSession() {
  const key = signingKey()
  if (!key) throw new Error('Admin is not configured')
  const expires = Date.now() + SESSION_SECONDS * 1000
  const store = await cookies()
  store.set(COOKIE_NAME, `${expires}.${sign(String(expires), key)}`, {
    httpOnly: true,
    secure: true,
    // The v0 preview renders inside an iframe, which requires SameSite=None.
    sameSite: 'none',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
}

export async function destroySession() {
  const store = await cookies()
  store.set(COOKIE_NAME, '', { httpOnly: true, secure: true, sameSite: 'none', path: '/', maxAge: 0 })
}

export async function isAdmin() {
  const key = signingKey()
  if (!key) return false
  const value = (await cookies()).get(COOKIE_NAME)?.value
  if (!value) return false
  const [expires, signature] = value.split('.')
  if (!expires || !signature || !/^\d+$/.test(expires)) return false
  if (Number(expires) < Date.now()) return false
  return safeEqual(signature, sign(expires, key))
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Unauthorized')
}

const memoryAttempts = new Map<string, { count: number; resetAt: number }>()

/** Returns false once a client exceeds the login attempt budget for the current window. */
export async function allowLoginAttempt() {
  const forwarded = (await headers()).get('x-forwarded-for') ?? 'unknown'
  const ip = forwarded.split(',')[0]?.trim() || 'unknown'
  const key = `sl:login:${ip}`

  if (redis) {
    try {
      const count = await redis.incr(key)
      if (count === 1) await redis.expire(key, LOGIN_WINDOW_SECONDS)
      return count <= MAX_LOGIN_ATTEMPTS
    } catch (error) {
      console.error('Login rate limit check failed:', error)
    }
  }

  const now = Date.now()
  const entry = memoryAttempts.get(key)
  if (!entry || entry.resetAt < now) {
    memoryAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_SECONDS * 1000 })
    return true
  }
  entry.count += 1
  return entry.count <= MAX_LOGIN_ATTEMPTS
}

export async function isSameOriginRequest(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  try {
    return Boolean(host) && new URL(origin).host === host
  } catch {
    return false
  }
}
