/**
 * 产品文案与配图配置
 * 图片 → public/media/
 */
export const systemInfo = {
  name: '自动搬运系统',
  tagline: 'Telegram 采集 · 审核 · App 展示',
  description:
    '一站式内容搬运方案：从 Telegram 免费/付费频道自动拉取资源，支持增量同步；图文自动检测与人工复核；附赠媒体资源库每日更新；Android App 支持浏览与评论互动。',
  statusBadge: '全自动搬运方案',
  primaryLabel: '查看能力',
  secondaryLabel: '合作套餐',
  contactLabel: '咨询套餐',
  contactEmail: 'colorssk2020@gmail.com',
  telegramQr: '/media/telegram_code.jpg',
  telegramName: 'Carlos',
}

/** 落地案例 APK：放到 public/downloads/，文件名与 fileName 一致 */
export const androidApp = {
  fileName: 'app-profile.apk',
  downloadName: '哇酷.apk',
  label: '落地案例 APK',
  sectionDesc: '提供已上线的 Android 落地案例 APK，下载安装即可体验完整 App 能力。',
  downloadBtn: '下载落地案例 APK',
  version: '1.0.0',
}

export const capabilities = [
  { icon: '📡', label: 'TG 频道采集', desc: '免费 / 付费频道' },
  { icon: '🔄', label: '增量同步', desc: '自动获取最新内容' },
  { icon: '🛡️', label: '图文审核', desc: '自动 + 人工复核' },
  { icon: '📦', label: '媒体资源库', desc: '附赠内容每日更新' },
  { icon: '💬', label: 'App 互动', desc: '评论等社区功能' },
  { icon: '🖥️', label: '多种交付', desc: '协助 / 托管 / 云端' },
]

/** 售卖套餐（页面不展示价格，详情私信咨询） */
export const salesPlans = [
  {
    id: 'assist',
    name: '协助部署版',
    tagline: '推荐',
    description: '完整系统部署在你的服务器，我们远程协助安装、配置与上手。',
    features: [
      'Telegram 采集与增量同步',
      '图文审核 + 人工复核',
      '媒体资源库',
      'Android App',
      '部署指导与技术答疑',
    ],
  },
  {
    id: 'managed',
    name: '托管版',
    tagline: '省心',
    description: '由我们负责服务器与环境维护，你专注内容与运营。',
    features: [
      '包含协助部署版全部能力',
      '代部署与运行环境维护',
      '系统更新与故障处理',
      '优先技术支持',
    ],
  },
  {
    id: 'cloud',
    name: '云端使用版',
    tagline: '轻量',
    description: '无需自备服务器，开通即可使用完整后台与 App 能力。',
    features: [
      '开箱即用的云端实例',
      '完整采集、审核、展示流程',
      '按约定配额使用',
      '持续技术支持',
    ],
  },
]

export const salesNote = '具体费用与周期请通过下方邮箱或 Telegram 扫码咨询，我们将根据需求推荐合适套餐。'

export const workflow = [
  {
    step: '01',
    title: 'Telegram 频道',
    desc: '接入免费或付费频道，配置采集规则',
  },
  {
    step: '02',
    title: '自动 / 增量搬运',
    desc: '定时任务 + 增量同步，持续拉取最新内容',
  },
  {
    step: '03',
    title: '图文审核',
    desc: '图片、文字自动检测，支持人工复核',
  },
  {
    step: '04',
    title: 'App 展示互动',
    desc: '审核通过后上架 App，用户可浏览评论',
  },
  {
    step: '05',
    title: '媒体资源库',
    desc: '附赠资源库后台每日更新，App 内统一浏览',
  },
]

export const featureSections = [
  {
    id: 'telegram-pull',
    tag: 'Telegram',
    icon: '📡',
    title: '免费 / 付费频道，自动采集',
    description:
      '对接 Telegram 频道，无论公开免费还是付费订阅，均可配置拉取。内容统一入库，进入审核与 App 展示流程。',
    highlights: [
      '支持免费与付费 TG 频道',
      '图片 / 文件 / 文本多类型',
      '采集任务与日志可查看',
    ],
    mediaLayout: 'desktop' as const,
    mediaItems: [
      {
        type: 'image' as const,
        src: '/media/telegram-channels.jpg',
        caption: '采集任务与同步日志',
      },
    ],
    reverse: false,
  },
  {
    id: 'telegram-auto',
    tag: '自动化',
    icon: '🔄',
    title: '自动搬运 + 增量同步',
    description:
      '支持全自动定时采集与增量模式——仅同步频道新增内容，省时省带宽，始终展示最新资源。',
    highlights: [
      '全自动 / 手动触发',
      '增量拉取，只处理新内容',
      '失败重试与状态提醒',
    ],
    mediaLayout: 'phones' as const,
    mediaItems: [
      {
        type: 'image' as const,
        src: '/media/telegram-incremental.jpg',
        caption: 'App 内容流展示',
      },
      {
        type: 'image' as const,
        src: '/media/telegram-incremental-2.jpg',
        caption: '增量同步后最新列表',
      },
    ],
    reverse: true,
  },
  {
    id: 'review',
    tag: '审核',
    icon: '🛡️',
    title: '图片 · 文字审核 + 人工复核',
    description:
      '入库后进入审核流程：对图片、文字进行规则检测；支持人工审核台通过或驳回，再进入 App 展示。',
    highlights: [
      '图片内容检测',
      '文字规则校验',
      '人工审核台一键处理',
    ],
    mediaLayout: 'phones' as const,
    mediaItems: [
      {
        type: 'image' as const,
        src: '/media/review-dashboard.jpg',
        caption: '待发布内容列表',
      },
      {
        type: 'image' as const,
        src: '/media/review-2.jpg',
        caption: '图片 · 文字检测',
      },
      {
        type: 'image' as const,
        src: '/media/review-3.jpg',
        caption: '人工复核操作',
      },
    ],
    reverse: false,
  },
  {
    id: 'media-library',
    tag: '资源库',
    icon: '📦',
    title: '附赠媒体资源库 · 每日更新',
    description:
      '系统附赠媒体资源库，多类内容后台每日自动更新，与 TG 采集内容一起在 App 内展示。',
    highlights: [
      '资源库随系统提供',
      '每日自动更新',
      'App 内浏览与检索',
    ],
    mediaLayout: 'phones' as const,
    mediaItems: [
      {
        type: 'image' as const,
        src: '/media/library-list.jpg',
        caption: '资源库分类浏览',
        badge: '列表',
      },
      {
        type: 'image' as const,
        src: '/media/library-detail.jpg',
        caption: '资源详情 / 播放页',
        badge: '详情',
      },
    ],
    reverse: true,
  },
  {
    id: 'app-social',
    tag: 'Android App',
    icon: '📱',
    title: 'App 浏览 · 评论互动',
    description:
      '用户通过 Android App 浏览已审核内容与资源库，支持评论等互动，与后台状态实时同步。',
    highlights: [
      '内容流 / 详情 / 搜索',
      '评论与互动',
      '与审核状态同步',
    ],
    mediaLayout: 'phones' as const,
    mediaItems: [
      {
        type: 'image' as const,
        src: '/media/app-feed.jpg',
        caption: 'App 内容首页',
        badge: '浏览',
      },
      {
        type: 'image' as const,
        src: '/media/app-comments.jpg',
        caption: 'App 评论互动',
        badge: '评论',
      },
    ],
    reverse: false,
  },
]
