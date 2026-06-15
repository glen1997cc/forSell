import { motion } from 'framer-motion'
import { systemInfo, androidApp } from '../data/content'
import { publicAsset } from '../lib/assets'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            {systemInfo.statusBadge}
          </motion.span>

          <h1 className={styles.title}>
            <span className={styles.gradient}>{systemInfo.name}</span>
            <br />
            {systemInfo.tagline}
          </h1>

          <p className={styles.desc}>{systemInfo.description}</p>

          <div className={styles.pills}>
            <span>📡 TG 采集</span>
            <span>🔄 增量搬运</span>
            <span>🛡️ 图文审核</span>
            <span>📦 资源库</span>
            <span>💬 App 互动</span>
          </div>

          <div className={styles.actions}>
            <motion.a
              href="#features"
              className={styles.primaryBtn}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {systemInfo.primaryLabel}
              <span className={styles.arrow}>→</span>
            </motion.a>
            <motion.a
              href="#plans"
              className={styles.secondaryBtn}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              {systemInfo.secondaryLabel}
            </motion.a>
            <motion.a
              href={publicAsset(`downloads/${androidApp.fileName}`)}
              download={androidApp.downloadName}
              className={styles.apkBtn}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              🤖 {androidApp.downloadBtn}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
