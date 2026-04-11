function LoadingCard({ title = '加载中', message = '正在请求最新的 App Store 数据...' }) {
  return (
    <section className="loading-card">
      <div className="loading-spinner" />
      <h3>{title}</h3>
      <p className="subtle-text">{message}</p>
    </section>
  )
}

export default LoadingCard
