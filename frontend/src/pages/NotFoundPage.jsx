import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="page-container narrow">
      <section className="not-found-card">
        <h1>页面不存在</h1>
        <p className="subtle-text">你访问的路由不存在。现在这个站已经改成 React Router 结构了，但别担心，回首页就行。</p>
        <div className="inline-actions">
          <Link className="back-button" to="/">回到首页</Link>
        </div>
      </section>
    </div>
  )
}

export default NotFoundPage
