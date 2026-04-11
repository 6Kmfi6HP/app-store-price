import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import SearchResults from '../components/SearchResults'
import EmptyState from '../components/EmptyState'
import LoadingCard from '../components/LoadingCard'
import { getAppList, getAreaList, getPopularSearchWordList } from '../lib/api'
import { cleanAppId } from '../lib/format'
import { buildDetailSearchParams, buildHomeSearchParams } from '../lib/routerState'

function HomePage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [appName, setAppName] = useState('ChatGPT')
  const [areaCode, setAreaCode] = useState('us')
  const [areaList, setAreaList] = useState([{ code: 'us', name: '美国' }])
  const [popularWords, setPopularWords] = useState([])
  const [showPopularWords, setShowPopularWords] = useState(false)
  const [appList, setAppList] = useState([])
  const [loadingAppList, setLoadingAppList] = useState(false)
  const [errorAppList, setErrorAppList] = useState('')
  const [appListCollapsed, setAppListCollapsed] = useState(false)
  const [bootLoading, setBootLoading] = useState(true)

  const blurTimeoutRef = useRef(null)
  const autoSearchKeyRef = useRef('')

  const urlQuery = searchParams.get('q') || ''
  const urlArea = searchParams.get('area') || ''
  const urlView = searchParams.get('view') || ''

  useEffect(() => {
    let active = true

    async function bootstrap() {
      try {
        const [areas, words] = await Promise.all([getAreaList(), getPopularSearchWordList()])
        if (!active) return
        if (areas?.length) {
          setAreaList(areas)
          setAreaCode((current) => {
            const routeArea = String(urlArea || '').trim().toLowerCase()
            if (routeArea && areas.some((area) => area.code === routeArea)) return routeArea
            return areas.some((area) => area.code === current) ? current : areas[0].code
          })
        }
        setPopularWords(words || [])
      } catch {
        if (!active) return
      } finally {
        if (active) setBootLoading(false)
      }
    }

    bootstrap()
    return () => {
      active = false
      if (blurTimeoutRef.current) window.clearTimeout(blurTimeoutRef.current)
    }
  }, [urlArea])

  useEffect(() => {
    const nextQuery = urlQuery.trim()
    if (nextQuery && nextQuery !== appName) {
      setAppName(nextQuery)
    }
  }, [appName, urlQuery])

  useEffect(() => {
    if (!urlArea) return
    const nextArea = urlArea.trim().toLowerCase()
    if (nextArea && nextArea !== areaCode) {
      setAreaCode(nextArea)
    }
  }, [areaCode, urlArea])

  const onSearch = useCallback(async (nextName = appName, options = {}) => {
    const { areaCodeOverride = areaCode, syncUrl = true } = options
    const keyword = nextName.trim()
    const nextArea = String(areaCodeOverride || areaCode || 'us').trim().toLowerCase()
    setShowPopularWords(false)

    if (!keyword) {
      setErrorAppList('请输入应用名称')
      return
    }
    if (keyword.length > 20) {
      setErrorAppList('应用名称长度不能超过20个字符')
      return
    }

    setLoadingAppList(true)
    setErrorAppList('')
    setAppList([])
    setAppListCollapsed(false)

    const nextParams = buildHomeSearchParams({ q: keyword, area: nextArea, view: 'results' })
    if (syncUrl) {
      setSearchParams(nextParams, { replace: false })
    }
    autoSearchKeyRef.current = `${keyword}::${nextArea}`

    try {
      const data = await getAppList({ appName: keyword, areaCode: nextArea })
      setAppList(data || [])
      if (!data?.length) setErrorAppList('未找到相关应用，请尝试更换关键词或地区')
    } catch (requestError) {
      setErrorAppList(requestError.message || '网络请求失败，请稍后重试')
    } finally {
      setLoadingAppList(false)
    }
  }, [appName, areaCode, setSearchParams])

  useEffect(() => {
    if (bootLoading) return

    const nextQuery = urlQuery.trim()
    const nextArea = String(urlArea || areaCode || 'us').trim().toLowerCase()

    if (!nextQuery) {
      autoSearchKeyRef.current = ''
      return
    }

    const nextKey = `${nextQuery}::${nextArea}`
    if (autoSearchKeyRef.current === nextKey) return

    autoSearchKeyRef.current = nextKey
    void onSearch(nextQuery, { areaCodeOverride: nextArea, syncUrl: false })
  }, [areaCode, bootLoading, onSearch, urlArea, urlQuery])

  function onSelectApp(app) {
    const normalizedAppId = cleanAppId(app?.appId)
    if (!normalizedAppId) return

    const detailParams = buildDetailSearchParams({
      name: app?.appName || appName,
      image: app?.appImage || '',
      q: appName,
      area: areaCode,
      tab: 'comparison',
    })

    navigate(`/detail/${normalizedAppId}?${detailParams.toString()}`)
  }

  const actionHint = useMemo(() => {
    if (loadingAppList) return null
    if (appList.length) return null
    if (errorAppList) return null
    if (urlView === 'results' && !bootLoading) {
      return <EmptyState title="没有搜索结果" message="换个关键词或地区试试，也许这个应用在别的区更容易找到。" />
    }
    return (
      <EmptyState
        title="输入应用名称，开始探索全球价格"
        message="支持查看 App Store 各地区售价、热门搜索、内购项目与折合人民币价格。"
      />
    )
  }, [appList.length, bootLoading, errorAppList, loadingAppList, urlView])

  return (
    <div className="page-container narrow">
      <section className="hero-block hero-block-polished">
        <h1 className="hero-title">探索全球应用定价</h1>
        <p className="hero-subtitle">对比 App Store 各区价格与内购项目</p>
      </section>

      <SearchBar
        appName={appName}
        areaCode={areaCode}
        areaList={areaList}
        loading={loadingAppList}
        error={errorAppList}
        popularWords={popularWords}
        showPopularWords={showPopularWords}
        onAppNameChange={(value) => {
          setAppName(value)
          if (errorAppList) setErrorAppList('')
        }}
        onAreaChange={(value) => {
          setAreaCode(value)
        }}
        onSearch={() => onSearch()}
        onSelectPopular={(word) => {
          setAppName(word)
          setShowPopularWords(false)
          onSearch(word)
        }}
        onInputFocus={() => {
          if (blurTimeoutRef.current) {
            window.clearTimeout(blurTimeoutRef.current)
            blurTimeoutRef.current = null
          }
          setShowPopularWords(true)
        }}
        onInputBlur={() => {
          blurTimeoutRef.current = window.setTimeout(() => {
            setShowPopularWords(false)
            blurTimeoutRef.current = null
          }, 200)
        }}
      />

      {bootLoading ? <LoadingCard title="初始化中" message="正在加载地区列表和热门搜索词..." /> : null}

      {loadingAppList ? <LoadingCard title="搜索中" message="正在从 App Store 拉取候选应用列表..." /> : null}

      <SearchResults
        items={appList}
        collapsed={appListCollapsed}
        onToggleCollapsed={() => setAppListCollapsed((value) => !value)}
        onSelectApp={onSelectApp}
      />

      {actionHint}
    </div>
  )
}

export default HomePage
