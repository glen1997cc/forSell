import { motion } from 'framer-motion'
import ShowcaseImage from './ShowcaseImage'
import styles from './PhoneMockup.module.css'

interface PhoneMockupProps {
  imageSrc?: string
  label?: string
}

export default function PhoneMockup({ imageSrc, label = 'App 预览' }: PhoneMockupProps) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 40, rotateY: -8 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.glow} />
      <motion.div
        className={styles.phone}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className={styles.frame}>
          <div className={styles.notch} />
          <div className={styles.screen}>
            {imageSrc ? (
              <ShowcaseImage src={imageSrc} alt={label} className={styles.screenImg} />
            ) : (
              <div className={styles.placeholder}>
                <div className={styles.placeholderHeader} />
                <div className={styles.placeholderCards}>
                  <div />
                  <div />
                </div>
                <div className={styles.placeholderList}>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={styles.placeholderRow} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
      <div className={styles.reflection} />
    </motion.div>
  )
}
