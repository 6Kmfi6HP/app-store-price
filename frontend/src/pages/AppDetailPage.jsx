import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import AppHeroCard from '../components/AppHeroCard'
import ComparisonPanel from '../components/ComparisonPanel'
import EmptyState from '../components/EmptyState'
import LoadingCard from '../components/LoadingCard'
import RegionPriceList from '../components/RegionPriceList'
import { ArrowLeftIcon, ComparisonIcon, ListIcon } from '../components/Icons'
import { getAppInfo, getAppInfoComparison } from '../lib/api'
import { cleanAppId } from '../lib/format'
import { buildHomeSearchParams, normalizeTab, paramsToString } from '../lib/routerState'

function AppDetailPage() {
  const { appId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [results, setResults] = useState([])
  const [comparisonResults, setComparisonResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedComparisonIndex, setSelectedComparisonIndex] = useState(0)

  const fallbackName = searchParams.get('name') || ''
  const fallbackImage = searchParams.get('image') || ''
  const originQuery = searchParams.get('q') || ''
  const originArea = searchParams.get('area') || ''
  const normalizedAppId = cleanAppId(appId)
  const currentTab = normalizeTab(searchParams.get('tab'))

  useEffect(() => {
    if (searchParams.get('tab') === currentTab) return
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', currentTab)
    setSearchParams(nextParams, { replace: true })
  }, [currentTab, searchParams, setSearchParams])

  useEffect(() => {
    let active = true

    async function fetchData() {
      setLoading(true)
      setError('')
      try {
        const [info, comparison] = await Promise.all([
          getAppInfo(normalizedAppId),
          getAppInfoComparison(normalizedAppId).catch(() => []),
        ])
        if (!active) return
        setResults(info || [])
        setComparisonResults(comparison || [])
        setSelectedComparisonIndex(0)
        if (!info?.length) {
          setError('未找到该应用的详细信息')
        }
      } catch (requestError) {
        if (!active) return
        setError(requestError.message || '获取详情失败，请检查网络')
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchData()
    return () => {
      active = false
    }
  }, [normalizedAppId])

  const currentApp = useMemo(() => (results[0] ? { ...results[0], appImage: fallbackImage || '/image.png' } : null), [fallbackImage, results])
  const continueSearchHref = `${originQuery || originArea ? '/' : '/'}${paramsToString(buildHomeSearchParams({ q: originQuery, area: originArea, view: originQuery ? 'results' : '' }))}`

  function handleTabChange(nextTab) {
    const normalizedTab = normalizeTab(nextTab)
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', normalizedTab)
    setSearchParams(nextParams, { replace: false })
  }

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1)
      return
    }
    navigate(continueSearchHref)
  }

  if (loading) {
    return (
      <div className="page-container">
        <LoadingCard title="加载应用详情" message="正在查询各区价格和内购项目，请稍候..." />
      </div>
    )
  }

  if (error && !results.length) {
    return (
      <div className="page-container narrow">
        <EmptyState
          title="暂时没拿到应用详情"
          message={error}
          action={
            <>
              <button type="button" className="back-button" onClick={handleBack}>
                返回上一页
              </button>
              <Link className="back-button" to={continueSearchHref}>回到首页</Link>
            </>
          }
        />
      </div>
    )
  }

  return (
    <div className="page-container detail-page">
      <div className="detail-actions-row">
        <button type="button" className="ghost-back-button" onClick={handleBack}>
          <ArrowLeftIcon />
          返回
        </button>
        <Link className="ghost-back-button" to={continueSearchHref}>继续搜索</Link>
      </div>

      <AppHeroCard app={currentApp} fallbackName={fallbackName} fallbackImage={fallbackImage} />

      <div className="tab-row detail-tab-row">
        <div className="tab-strip tab-strip-html-like">
          <button type="button" className={`tab-button ${currentTab === 'comparison' ? 'active' : ''}`} onClick={() => handleTabChange('comparison')}>
            <ComparisonIcon />
            全球比价
          </button>
          <button type="button" className={`tab-button ${currentTab === 'list' ? 'active' : ''}`} onClick={() => handleTabChange('list')}>
            <ListIcon />
            分地区详情
          </button>
        </div>
      </div>

      {currentTab === 'comparison' ? (
        comparisonResults.length ? (
          <ComparisonPanel items={comparisonResults} selectedIndex={selectedComparisonIndex} onSelect={setSelectedComparisonIndex} />
        ) : (
          <EmptyState title="比价数据暂不可用" message="应用详情已加载，但当前没有返回可展示的全球比价结果。" />
        )
      ) : (
        <RegionPriceList items={results} fallbackImage={fallbackImage} />
      )}
    </div>
  )
}

export default AppDetailPage
