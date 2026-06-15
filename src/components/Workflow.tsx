import { motion } from 'framer-motion'
import { workflow } from '../data/content'
import styles from './Workflow.module.css'

export default function Workflow() {
  return (
    <section id="workflow" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.tag}>业务闭环</span>
          <h2>从 Telegram 到 App 展示</h2>
          <p>采集 → 审核 → 上架 → 资源库更新，全流程在同一系统内完成。</p>
        </motion.div>

        <div className={styles.timeline}>
          {workflow.map((item, i) => (
            <motion.div
              key={item.step}
              className={styles.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className={styles.marker}>
                <span>{item.step}</span>
              </div>
              <div className={styles.body}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
