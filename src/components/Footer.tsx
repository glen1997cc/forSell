import { systemInfo } from '../data/content'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const initial = systemInfo.name.charAt(0)

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>{initial}</span>
          <span>{systemInfo.name}</span>
        </div>
        <p className={styles.copy}>
          © {year} {systemInfo.name}. All rights reserved.
        </p>
        <div className={styles.links}>
          <a href="#workflow">业务流程</a>
          <a href="#features">核心能力</a>
          <a href="#plans">合作套餐</a>
          <span className={styles.email}>{systemInfo.contactEmail}</span>
        </div>
      </div>
    </footer>
  )
}
