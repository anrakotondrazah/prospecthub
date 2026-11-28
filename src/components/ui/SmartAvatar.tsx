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
 * SmartAvatar - Avatar with automatic fallback cascade:
 * 1. Uploaded avatar (avatarUrl)
 * 2. Gravatar (from email)
 * 3. Initials (from firstName/lastName)
 */
export function SmartAvatar({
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
  const [failedSources, setFailedSources] = useState<Set<string>>(new Set())
  const [sourceGeneration, setSourceGeneration] = useState(0)

  const initials = getInitials(firstName, lastName)

  // Reset ALL state AND increment generation when avatarUrl OR email changes
  useEffect(() => {
    setImageUrl(avatarUrl || null)
    setFailedSources(new Set())
    setSourceGeneration(prev => prev + 1)
  }, [avatarUrl, email])

  // Try Gravatar if no uploaded avatar
  useEffect(() => {
    if (!avatarUrl && email && !failedSources.has('gravatar')) {
      const currentGen = sourceGeneration
      // Use '404' default to trigger error handler if no Gravatar exists
      getGravatarUrl(email, 160, '404').then(url => {
        // Only apply if inputs haven't changed
        if (sourceGeneration === currentGen) {
          setImageUrl(url)
        }
      })
    }
  }, [avatarUrl, email, failedSources, sourceGeneration])

  const handleImageError = () => {
    if (imageUrl === avatarUrl && email && !failedSources.has('uploaded')) {
      // Uploaded URL failed, try Gravatar
      const currentGen = sourceGeneration
      setFailedSources(prev => new Set([...prev, 'uploaded']))
      getGravatarUrl(email, 160, '404').then(url => {
        // Only apply if inputs haven't changed
        if (sourceGeneration === currentGen) {
          setImageUrl(url)
        }
      })
    } else if (email && !failedSources.has('gravatar')) {
      // Gravatar failed, show initials
      setFailedSources(prev => new Set([...prev, 'gravatar']))
      setImageUrl(null)
    } else {
      // All sources failed, show initials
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
        <AvatarText>{initials}</AvatarText>
      )}
      {status && (
        <AvatarBadge position="bottom">
          <AvatarBadgeStatus status={status} />
        </AvatarBadge>
      )}
    </Avatar>
  )
}

export type { SmartAvatarProps }
