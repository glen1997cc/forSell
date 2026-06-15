/** GitHub Pages 相对路径，兼容 base: './' */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL
  const normalized = path.replace(/^\//, '')
  return `${base}${normalized}`
}
