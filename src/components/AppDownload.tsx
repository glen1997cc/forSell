import { motion } from 'framer-motion'
import { androidApp } from '../data/content'
import { publicAsset } from '../lib/assets'
import styles from './AppDownload.module.css'

export default function AppDownload() {
  const apkHref = publicAsset(`downloads/${androidApp.fileName}`)

  return (
    <section id="download-app" className={styles.section}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.iconWrap}>
          <span className={styles.androidIcon} aria-hidden>
            🤖
          </span>
        </div>
        <div className={styles.copy}>
          <span className={styles.tag}>{androidApp.label}</span>
          <h2>{androidApp.label}</h2>
          <p>{androidApp.sectionDesc}</p>
          {androidApp.version && (
            <span className={styles.version}>版本 {androidApp.version}</span>
          )}
        </div>
        <motion.a
          href={apkHref}
          download={androidApp.downloadName}
          className={styles.downloadBtn}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className={styles.btnIcon}>⬇</span>
          {androidApp.downloadBtn}
        </motion.a>
      </motion.div>
    </section>
  )
}
