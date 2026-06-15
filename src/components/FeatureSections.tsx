import { motion } from 'framer-motion'
import { featureSections } from '../data/content'
import FeatureMediaGrid, {
  resolveMediaItems,
  resolveMediaLayout,
} from './FeatureMediaGrid'
import styles from './FeatureSections.module.css'

const hues = [220, 260, 300, 180, 140]

export default function FeatureSections() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.tag}>核心能力</span>
          <h2>采集、审核、展示，一站完成</h2>
          <p>以下为各模块说明，配图放入 public/media/ 对应路径即可。</p>
        </motion.div>

        <div className={styles.list}>
          {featureSections.map((section, i) => {
            const items = resolveMediaItems(section)
            const layout = resolveMediaLayout(section, items.length)

            return (
            <motion.article
              key={section.id}
              className={`${styles.block} ${section.reverse ? styles.reverse : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              <div className={styles.copy}>
                <span className={styles.icon}>{section.icon}</span>
                <span className={styles.sectionTag}>{section.tag}</span>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <ul>
                  {section.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.mediaCol}>
                <FeatureMediaGrid
                  items={items}
                  layout={layout}
                  hue={hues[i % hues.length]}
                />
              </div>
            </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
