import { ExternalLinkIcon } from './Icons'
import { formatNumber } from '../lib/format'

function RegionPriceList({ items, fallbackImage }) {
  if (!items.length) return null

  return (
    <section className="panel panel-premium panel-html-like">
      <div className="region-list">
        {items.map((app) => (
          <article key={app.area} className="region-card region-card-premium region-card-html-like">
            <div className="region-header region-header-html-like">
              <div className="region-main region-main-html-like">
                <div className="region-art-wrap">
                  <div className="app-icon app-icon-detail">
                    <img src={fallbackImage || '/image.png'} alt={app.name} />
                  </div>
                  <div className="region-floating-badge area-pill area-pill-dark">
                    <span className={`fi fi-${String(app.area).toLowerCase()}`} />
                    <span>{app.areaName || app.area}</span>
                  </div>
                </div>
                <div className="region-copy">
                  <h4 className="region-title">{app.name}</h4>
                  <p className="region-desc">{app.subtitle || ''}</p>
                  <div className="card-meta region-meta-html-like">
                    <span className="pill">{app.developer}</span>
                    {app.appStoreUrl ? (
                      <a className="pill inline-pill-link inline-pill-store" href={app.appStoreUrl} target="_blank" rel="noreferrer">
                        App Store
                        <span className="inline-pill-arrow"><ExternalLinkIcon /></span>
                      </a>
                    ) : null}
                  </div>
                  <div className="region-price-pill">
                    <span className="region-price-main">
                      {Number(app?.price?.price) === 0 ? '免费' : `${app?.price?.currency || ''} ${formatNumber(app?.price?.price, app?.price?.locale || 'en-US')}`}
                    </span>
                    {Number(app?.price?.price) > 0 ? <span className="region-price-note">≈ ¥{formatNumber(app?.price?.cnyPrice, 'zh-CN')}</span> : null}
                  </div>
                </div>
              </div>
            </div>

            <div className="purchase-table purchase-table-premium purchase-table-html-like">
              <div className="purchase-head">
                <div>项目名称</div>
                <div className="right">价格</div>
                <div className="right">约合人民币</div>
              </div>
              {(app.inAppPurchaseList || []).length ? (
                app.inAppPurchaseList.map((purchase, index) => (
                  <div className="purchase-row" key={`${purchase.object}-${index}`}>
                    <strong>{purchase.object}</strong>
                    <div className="right">
                      {Number(purchase?.price?.price) === 0
                        ? '免费'
                        : `${purchase?.price?.currency || ''} ${formatNumber(purchase?.price?.price, purchase?.price?.locale || 'en-US')}`}
                    </div>
                    <div className="right">
                      {Number(purchase?.price?.price) === 0 ? '' : `¥ ${formatNumber(purchase?.price?.cnyPrice, 'zh-CN')}`}
                    </div>
                  </div>
                ))
              ) : (
                <div className="purchase-row purchase-row-empty">
                  <strong>无内购项目</strong>
                  <div className="right"></div>
                  <div className="right"></div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RegionPriceList
