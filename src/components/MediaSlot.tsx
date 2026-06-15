import { useState } from 'react'
import { publicAsset } from '../lib/assets'
import styles from './MediaSlot.module.css'

export interface MediaConfig {
  type: 'image' | 'video'
  src: string
  poster?: string
  caption: string
  badge?: string
}

interface MediaSlotProps extends MediaConfig {
  className?: string
  hue?: number
  aspect?: 'video' | 'wide' | 'phone' | 'auto'
  fit?: 'cover' | 'contain'
}

export default function MediaSlot({
  type,
  src,
  poster,
  caption,
  className = '',
  hue = 250,
  aspect = 'wide',
  fit = 'cover',
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false)

  const resolvedSrc = publicAsset(src)
  const resolvedPoster = poster ? publicAsset(poster) : undefined

  if (failed) {
    return (
      <div
        className={`${styles.placeholder} ${styles[aspect]} ${className}`}
        style={{ '--hue': hue } as React.CSSProperties}
        role="img"
        aria-label={caption}
      >
        <div className={styles.placeholderInner}>
          <span className={styles.badge}>🖼 配图</span>
          <span className={styles.text}>{caption}</span>
          <code className={styles.path}>{src}</code>
        </div>
      </div>
    )
  }

  if (type === 'video') {
    return (
      <div className={`${styles.wrap} ${styles[aspect]} ${className}`}>
        <video
          className={styles.media}
          src={resolvedSrc}
          poster={resolvedPoster}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
        >
          <track kind="captions" />
        </video>
      </div>
    )
  }

  const fitClass = fit === 'contain' ? styles.contain : ''

  return (
    <div className={`${styles.wrap} ${styles[aspect]} ${fitClass} ${className}`}>
      <img
        className={styles.media}
        src={resolvedSrc}
        alt={caption}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
