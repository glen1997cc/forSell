import { motion } from 'framer-motion'
import { systemInfo, androidApp, salesNote } from '../data/content'
import { publicAsset } from '../lib/assets'
import styles from './CTA.module.css'

export default function CTA() {
  return (
    <section id="contact" className={styles.section}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className={styles.glow} />
        <h2>咨询 {systemInfo.name}</h2>
        <p>{salesNote}</p>

        <div className={styles.contactRow}>
          <div className={styles.contactBox}>
            <span className={styles.contactLabel}>邮件联系</span>
            <span className={styles.email}>{systemInfo.contactEmail}</span>
          </div>

          <div className={styles.contactBox}>
            <span className={styles.contactLabel}>Telegram 联系</span>
            <img
              className={styles.telegramQr}
              src={publicAsset(systemInfo.telegramQr)}
              alt={`Telegram 联系 ${systemInfo.telegramName}`}
              loading="lazy"
            />
            <span className={styles.telegramHint}>扫码添加 {systemInfo.telegramName}</span>
          </div>
        </div>

        <div className={styles.buttons}>
          <motion.a
            href={publicAsset(`downloads/${androidApp.fileName}`)}
            download={androidApp.downloadName}
            className={styles.apk}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            {androidApp.downloadBtn}
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
