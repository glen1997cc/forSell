import { motion } from 'framer-motion'
import { salesPlans, salesNote } from '../data/content'
import styles from './SalesPlans.module.css'

export default function SalesPlans() {
  return (
    <section id="plans" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.tag}>合作套餐</span>
          <h2>三种交付方式，按需选择</h2>
          <p>{salesNote}</p>
        </motion.div>

        <div className={styles.grid}>
          {salesPlans.map((plan, i) => (
            <motion.article
              key={plan.id}
              className={`${styles.card} ${plan.id === 'assist' ? styles.featured : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              {plan.tagline && <span className={styles.badge}>{plan.tagline}</span>}
              <h3>{plan.name}</h3>
              <p className={styles.desc}>{plan.description}</p>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#contact" className={styles.link}>
                咨询此套餐 →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
