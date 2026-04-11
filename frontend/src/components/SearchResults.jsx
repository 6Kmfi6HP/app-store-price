import { ChevronDownIcon } from './Icons'

function SearchResults({ title = '搜索结果', items, collapsed, onToggleCollapsed, onSelectApp }) {
  if (!items.length) return null

  return (
    <section className="panel-stack">
      <div className="list-header search-results-header">
        <h2>{title}</h2>
        <button type="button" className="collapse-link results-toggle" onClick={onToggleCollapsed}>
          <span>{collapsed ? '展开全部' : '收起'}</span>
          <span className={`results-toggle-icon ${collapsed ? '' : 'expanded'}`}><ChevronDownIcon /></span>
        </button>
      </div>

      {!collapsed ? (
        <div className="results-grid results-grid-polished">
          {items.map((app) => {
            const normalizedPlatform = String(app.platform || '').toLowerCase()
            const platformLabel = normalizedPlatform === 'mac' ? 'Mac' : normalizedPlatform === 'tv' ? 'TV' : ''

            return (
              <button key={app.appId} type="button" className="result-card result-card-polished result-card-inline" onClick={() => onSelectApp(app)}>
                <div className="card-head card-head-inline">
                  <div className="app-icon app-icon-search">
                    <img src={app.appImage} alt={app.appName} />
                  </div>
                  <div className="result-card-body">
                    <div className="result-title-row">
                      <h3 className="card-title">{app.appName}</h3>
                      {platformLabel ? <span className="platform-badge">{platformLabel}</span> : null}
                    </div>
                    <p className="card-desc">{app.appDesc || '应用'}</p>
                  </div>
                  <div className="result-arrow-wrap">
                    <span className="result-arrow">›</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <button type="button" className="collapsed-results-card" onClick={onToggleCollapsed}>
          已折叠搜索结果，点击查看
        </button>
      )}
    </section>
  )
}

export default SearchResults
