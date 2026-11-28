'use client'

import { useState, useEffect } from 'react'
import {
  Avatar,
  AvatarImage,
  AvatarText,
  AvatarBadge,
  AvatarBadgeStatus,
  type AvatarSize,
  type AvatarShape,
  type AvatarVariant,
  type StatusVariant,
} from './Avatar'
import { getGravatarUrl, getInitials } from '@/lib/utils/gravatar'

interface SmartAvatarProps {
  avatarUrl?: string | null
  email?: string | null
  firstName?: string | null
  lastName?: string | null
  size?: AvatarSize
  shape?: AvatarShape
  variant?: AvatarVariant
  status?: StatusVariant
  stroke?: boolean
  className?: string
}

/**
 * Inner component that handles the avatar loading logic.
 * Remounts when sources change via key prop.
 */
function SmartAvatarInner({
  avatarUrl,
  email,
  firstName,
  lastName,
  size = 'md',
  shape = 'circle',
  variant = 'default',
  status,
  stroke = true,
  className,
}: SmartAvatarProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(avatarUrl || null)
  const [gravatarUrl, setGravatarUrl] = useState<string | null>(null)
  const [failedSources, setFailedSources] = useState<Set<string>>(new Set())

  const initials = getInitials(firstName, lastName)

  // Try Gravatar if no uploaded avatar
  useEffect(() => {
    if (!avatarUrl && email && !failedSources.has('gravatar')) {
      // Use '404' default to trigger error handler if no Gravatar exists
      getGravatarUrl(email, 160, '404').then(url => {
        setGravatarUrl(url)
        setImageUrl(url)
      })
    }
  }, [avatarUrl, email, failedSources])

  const handleImageError = () => {
    if (imageUrl === avatarUrl && email && !failedSources.has('uploaded')) {
      // Uploaded URL failed, try Gravatar
      setFailedSources(prev => new Set([...prev, 'uploaded']))
      getGravatarUrl(email, 160, '404').then(url => {
        setGravatarUrl(url)
        setImageUrl(url)
      })
    } else if (gravatarUrl && imageUrl === gravatarUrl && !failedSources.has('gravatar')) {
      // Gravatar URL failed, show initials
      setFailedSources(prev => new Set([...prev, 'gravatar']))
      setImageUrl(null)
    } else if (imageUrl !== null) {
      // Unknown source failed, show initials
      setImageUrl(null)
    }
  }

  const shouldShowImage = imageUrl !== null

  return (
    <Avatar
      size={size}
      shape={shape}
      variant={variant}
      stroke={stroke}
      className={className}
    >
      {shouldShowImage ? (
        <AvatarImage
          src={imageUrl}
          alt={`${firstName || ''} ${lastName || ''}`.trim() || 'Avatar'}
          onError={handleImageError}
        />
      ) : (
        <>
          {/* Visually hidden full name for screen readers */}
          <span className="sr-only">
            {`${firstName || ''} ${lastName || ''}`.trim() || 'Avatar'}
          </span>
          {/* Visible initials hidden from assistive technology */}
          <AvatarText aria-hidden="true">{initials}</AvatarText>
        </>
      )}
      {status && (
        <AvatarBadge position="bottom">
          <AvatarBadgeStatus status={status} />
        </AvatarBadge>
      )}
    </Avatar>
  )
}

/**
 * SmartAvatar - Avatar with automatic fallback cascade:
 * 1. Uploaded avatar (avatarUrl)
 * 2. Gravatar (from email)
 * 3. Initials (from firstName/lastName)
 *
 * Uses a keyed inner component to reset state when sources change.
 */
export function SmartAvatar(props: SmartAvatarProps) {
  // Create stable key from sources to force remount when they change
  const sourceKey = `${props.avatarUrl || ''}-${props.email || ''}`

  return <SmartAvatarInner key={sourceKey} {...props} />
}

export type { SmartAvatarProps }
