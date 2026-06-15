import { useState } from 'react'
import { publicAsset } from '../lib/assets'
import styles from './ShowcaseImage.module.css'

interface ShowcaseImageProps {
  src: string
  alt: string
  className?: string
  hue?: number
}

export default function ShowcaseImage({ src, alt, className = '', hue = 250 }: ShowcaseImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`${styles.placeholder} ${className}`}
        style={{ '--hue': hue } as React.CSSProperties}
        role="img"
        aria-label={alt}
      >
        <div className={styles.placeholderInner}>
          <span className={styles.icon}>📱</span>
          <span className={styles.text}>{alt}</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={publicAsset(src)}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  )
}
