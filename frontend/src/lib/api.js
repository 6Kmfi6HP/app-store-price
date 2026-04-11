import axios from 'axios'

const api = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
})

async function unwrap(request) {
  const response = await request
  const payload = response.data

  if (payload?.code === 0) {
    return payload.data
  }

  throw new Error(payload?.message || '请求失败，请稍后再试')
}

export function getAreaList() {
  return unwrap(api.post('/app/getAreaList', {}))
}

export function getPopularSearchWordList() {
  return unwrap(api.post('/app/getPopularSearchWordList', {}))
}

export function getAppList({ appName, areaCode }) {
  return unwrap(api.post('/app/getAppList', { appName, areaCode }))
}

export function getAppInfo(appId) {
  return unwrap(api.post('/app/getAppInfo', { appId }))
}

export function getAppInfoComparison(appId) {
  return unwrap(api.post('/app/getAppInfoComparison', { appId }))
}
