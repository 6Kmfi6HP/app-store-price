export function formatNumber(value, locale = 'en-US') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '--'
  }

  return Number(value).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function formatCny(value) {
  if (Number(value) === 0) return '免费'
  return `¥ ${formatNumber(value, 'zh-CN')}`
}

export function cleanAppId(appId) {
  const raw = String(appId ?? '').trim()
  return raw.toLowerCase().startsWith('id') ? raw.slice(2) : raw
}
