import { ExternalLinkIcon } from './Icons'

function AppHeroCard({ app, fallbackName, fallbackImage }) {
  return (
    <section className="hero-card hero-card-premium hero-card-html-like">
      <div className="hero-card-grid hero-card-grid-html-like">
        <div className="hero-card-media-wrap">
          <div className="app-icon large hero-icon-wrap">
            <img src={app?.appImage || fallbackImage || '/image.png'} alt={app?.name || fallbackName || 'app'} />
          </div>
        </div>
        <div className="hero-card-copy">
          <h2>{app?.name || fallbackName || '应用详情'}</h2>
          <p className="hero-note">{app?.subtitle || ''}</p>
          <div className="detail-meta detail-meta-html-like">
            {app?.developer ? <span className="inline-pill">{app.developer}</span> : <span className="inline-pill">Developer</span>}
            {app?.appStoreUrl ? (
              <a className="inline-pill inline-pill-link inline-pill-store" href={app.appStoreUrl} target="_blank" rel="noreferrer">
                App Store
                <span className="inline-pill-arrow"><ExternalLinkIcon /></span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppHeroCard
