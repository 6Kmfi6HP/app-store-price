import { formatNumber } from '../lib/format'

function ComparisonPanel({ items, selectedIndex, onSelect }) {
  if (!items.length) return null

  const selected = items[selectedIndex] || items[0]

  return (
    <section className="comparison-panel comparison-panel-premium comparison-panel-html-like">
      <div className="comparison-tabs-shell">
        <div className="segmented-scroll comparison-tabs">
          {items.map((item, index) => (
            <button
              key={`${item.object}-${index}`}
              type="button"
              className={`segment-button comparison-chip ${index === selectedIndex ? 'active' : ''}`}
              onClick={() => onSelect(index)}
            >
              {item.object}
            </button>
          ))}
        </div>
      </div>

      <div className="comparison-current-object">{selected?.object}</div>

      <div className="price-grid price-grid-premium price-grid-html-like">
        {selected?.priceList?.map((price, index) => {
          const isFree = Number(price.price) === 0
          const isBest = index === 0 && !isFree
          return (
            <article key={`${price.area}-${index}`} className={`price-grid-card price-grid-card-html-like ${isBest ? 'best' : ''}`}>
              {isBest ? <div className="best-badge">最低</div> : null}
              <div className="split-row split-row-country">
                <span className={`fi fi-${String(price.area).toLowerCase()}`} />
                <span className="muted">{price.areaName}</span>
              </div>
              <div className={`price-number ${isFree ? 'free' : isBest ? 'best' : ''}`}>
                {isFree ? (
                  '免费'
                ) : (
                  <>
                    <span className="price-currency-prefix">¥</span>
                    {formatNumber(price.cnyPrice, 'zh-CN')}
                  </>
                )}
              </div>
              {!isFree ? (
                <div className="foreign-price foreign-price-html-like">
                  <span>{price.currency}</span>
                  <span>{formatNumber(price.price, price.locale || 'en-US')}</span>
                </div>
              ) : null}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ComparisonPanel
