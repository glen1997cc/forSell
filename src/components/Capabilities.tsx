import { motion } from 'framer-motion'
import { capabilities } from '../data/content'
import styles from './Capabilities.module.css'

export default function Capabilities() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {capabilities.map((item, i) => (
          <motion.div
            key={item.label}
            className={styles.item}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <span className={styles.icon}>{item.icon}</span>
            <div>
              <strong>{item.label}</strong>
              <span>{item.desc}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
