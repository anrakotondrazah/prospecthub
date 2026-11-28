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
  const [imageError, setImageError] = useState(false)
  const [gravatarChecked, setGravatarChecked] = useState(false)

  const initials = getInitials(firstName, lastName)

  // Reset state when avatarUrl changes
  useEffect(() => {
    if (avatarUrl) {
      setImageUrl(avatarUrl)
      setImageError(false)
      setGravatarChecked(false)
    }
  }, [avatarUrl])

  // Try Gravatar if no uploaded avatar
  useEffect(() => {
    if (!avatarUrl && email && !gravatarChecked) {
      setGravatarChecked(true)
      // Use Gravatar with blank default - if no Gravatar exists, it returns transparent
      const gravatarUrl = getGravatarUrl(email, 160, 'blank')
      setImageUrl(gravatarUrl)
    }
  }, [avatarUrl, email, gravatarChecked])

  const handleImageError = () => {
    setImageError(true)
    setImageUrl(null)
  }

  const shouldShowImage = imageUrl && !imageError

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
