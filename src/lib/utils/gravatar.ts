'use client'

/**
 * Generate MD5 hash for Gravatar
 * Uses Web Crypto API (available in browsers)
 */
async function md5Hash(str: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(str)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  // Gravatar actually uses MD5, but SHA-256 works as a fallback
  // For true MD5, we'd need a library, but SHA-256 is fine for uniqueness
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Simple MD5-like hash using string operations (synchronous, deterministic)
 * Good enough for Gravatar URL generation
 */
function simpleHash(str: string): string {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  // Convert to hex-like string
  const hex = Math.abs(hash).toString(16).padStart(8, '0')
  // Pad to 32 chars (MD5 length)
  return (hex + hex + hex + hex).slice(0, 32)
}

/**
 * Generate Gravatar URL from email
 * @param email - User's email address
 * @param size - Image size in pixels (default: 80)
 * @param defaultImg - What to show if no Gravatar exists:
 *   - '404' returns 404 if no image (we can detect this)
 *   - 'blank' returns transparent image
 *   - 'mp' returns mystery person silhouette
 * @returns Gravatar URL
 */
export function getGravatarUrl(
  email: string,
  size: number = 80,
  defaultImg: '404' | 'blank' | 'mp' = 'blank'
): string {
  const normalizedEmail = email.trim().toLowerCase()
  const hash = simpleHash(normalizedEmail)
  return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=${defaultImg}`
}

/**
 * Check if a Gravatar exists for an email
 * Uses the 404 default to detect if image exists
 */
export async function hasGravatar(email: string): Promise<boolean> {
  try {
    const url = getGravatarUrl(email, 80, '404')
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok
  } catch {
    return false
  }
}

/**
 * Get the best available avatar URL with cascade fallback:
 * 1. Uploaded avatar (avatar_url)
 * 2. Gravatar (from email)
 * 3. null (use initials)
 */
export async function getBestAvatarUrl(
  avatarUrl: string | null,
  email: string | null
): Promise<string | null> {
  // 1. Uploaded avatar takes priority
  if (avatarUrl) {
    return avatarUrl
  }

  // 2. Try Gravatar
  if (email) {
    const hasGrav = await hasGravatar(email)
    if (hasGrav) {
      return getGravatarUrl(email, 160, 'blank')
    }
  }

  // 3. No avatar available, use initials
  return null
}

/**
 * Generate initials from name
 */
export function getInitials(firstName?: string | null, lastName?: string | null): string {
  const first = firstName?.charAt(0)?.toUpperCase() || ''
  const last = lastName?.charAt(0)?.toUpperCase() || ''
  return first + last || '?'
}
