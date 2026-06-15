import type { MediaConfig } from './MediaSlot'
import MediaSlot from './MediaSlot'
import PhoneFanShowcase from './PhoneFanShowcase'
import PhoneDuoShowcase from './PhoneDuoShowcase'
import styles from './FeatureMediaGrid.module.css'

export type MediaLayout = 'single' | 'phones' | 'desktop' | 'stack'

interface FeatureMediaGridProps {
  items: MediaConfig[]
  layout: MediaLayout
  hue: number
}

export default function FeatureMediaGrid({ items, layout, hue }: FeatureMediaGridProps) {
  if (layout === 'phones') {
    if (items.length === 3) {
      return <PhoneFanShowcase items={items} hue={hue} />
    }

    if (items.length === 2) {
      return <PhoneDuoShowcase items={items} hue={hue} />
    }

    const countClass = items.length === 1 ? styles.phonesSingle : ''

    return (
      <div className={`${styles.phones} ${countClass}`}>
        {items.map((item, j) => (
          <figure key={item.src} className={styles.phoneFrame}>
            <MediaSlot
              {...item}
              hue={hue + j * 20}
              aspect="phone"
              fit="contain"
            />
            {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>
    )
  }

  if (layout === 'desktop') {
    const item = items[0]
    return (
      <figure className={styles.desktopFrame}>
        <MediaSlot {...item} hue={hue} aspect="auto" fit="contain" />
        {item.caption && <figcaption className={styles.caption}>{item.caption}</figcaption>}
      </figure>
    )
  }

  if (layout === 'stack') {
    const [first, ...rest] = items
    return (
      <div className={styles.stack}>
        <MediaSlot {...first} hue={hue} aspect="wide" />
        {rest.map((item, j) => (
          <MediaSlot
            key={item.src}
            {...item}
            hue={hue + (j + 1) * 20}
            aspect="wide"
            className={styles.stackExtra}
          />
        ))}
      </div>
    )
  }

  const item = items[0]
  return <MediaSlot {...item} hue={hue} aspect="wide" />
}

export function resolveMediaItems(section: {
  mediaItems?: MediaConfig[]
  media?: MediaConfig
  extraMedia?: MediaConfig[]
}): MediaConfig[] {
  if (section.mediaItems?.length) return section.mediaItems
  return [section.media, ...(section.extraMedia ?? [])].filter(
    (item): item is MediaConfig => Boolean(item),
  )
}

export function resolveMediaLayout(
  section: { mediaLayout?: MediaLayout },
  count: number,
): MediaLayout {
  if (section.mediaLayout) return section.mediaLayout
  if (count <= 1) return 'single'
  return 'stack'
}
