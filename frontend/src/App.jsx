import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import ScrollToTopButton from './components/ScrollToTopButton'
import HomePage from './pages/HomePage'
import AppDetailPage from './pages/AppDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import { useTheme } from './hooks/useTheme'

function App() {
  useTheme()

  return (
    <div className="app-shell">
      <Header />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/detail/:appId" element={<AppDetailPage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} App Store Price. Designed for Global Discovery.</p>
      </footer>
      <ScrollToTopButton />
    </div>
  )
}

export default App
