import { useState } from 'react'
import { motion } from 'framer-motion'
import type { MediaConfig } from './MediaSlot'
import { publicAsset } from '../lib/assets'
import styles from './PhoneFanShowcase.module.css'

const positions = ['left', 'center', 'right'] as const

interface PhoneFanShowcaseProps {
  items: MediaConfig[]
  hue?: number
}

function PhoneScreen({ item, hue }: { item: MediaConfig; hue: number }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={styles.screenFallback}
        style={{ '--hue': hue } as React.CSSProperties}
        role="img"
        aria-label={item.caption}
      >
        <span>🖼</span>
        <p>{item.caption}</p>
      </div>
    )
  }

  return (
    <img
      className={styles.screenImg}
      src={publicAsset(item.src)}
      alt={item.caption}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}

export default function PhoneFanShowcase({ items, hue = 300 }: PhoneFanShowcaseProps) {
  return (
    <div className={styles.stage}>
      <div className={styles.glow} style={{ '--hue': hue } as React.CSSProperties} />

      <div className={styles.fan}>
        {items.slice(0, 3).map((item, index) => (
          <figure
            key={item.src}
            className={styles.phone}
            data-pos={positions[index]}
          >
            <motion.div
              className={styles.device}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <div className={styles.bezel}>
                <div className={styles.notch} />
                <div className={styles.screen}>
                  <PhoneScreen item={item} hue={hue + index * 18} />
                </div>
              </div>
            </motion.div>
            <figcaption className={styles.caption}>
              <span className={styles.step}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.captionText}>{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
