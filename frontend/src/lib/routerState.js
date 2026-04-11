export function normalizeTab(value) {
  return value === 'list' ? 'list' : 'comparison'
}

export function buildHomeSearchParams({ q = '', area = '', view = '' } = {}) {
  const params = new URLSearchParams()
  const normalizedQuery = String(q || '').trim()
  const normalizedArea = String(area || '').trim().toLowerCase()
  const normalizedView = String(view || '').trim()

  if (normalizedQuery) params.set('q', normalizedQuery)
  if (normalizedArea) params.set('area', normalizedArea)
  if (normalizedView) params.set('view', normalizedView)

  return params
}

export function buildDetailSearchParams({
  name = '',
  image = '',
  q = '',
  area = '',
  tab = 'comparison',
} = {}) {
  const params = new URLSearchParams()
  const normalizedName = String(name || '').trim()
  const normalizedImage = String(image || '').trim()
  const normalizedQuery = String(q || '').trim()
  const normalizedArea = String(area || '').trim().toLowerCase()
  const normalizedTab = normalizeTab(tab)

  if (normalizedName) params.set('name', normalizedName)
  if (normalizedImage) params.set('image', normalizedImage)
  if (normalizedQuery) params.set('q', normalizedQuery)
  if (normalizedArea) params.set('area', normalizedArea)
  params.set('tab', normalizedTab)

  return params
}

export function paramsToString(params) {
  const text = params.toString()
  return text ? `?${text}` : ''
}