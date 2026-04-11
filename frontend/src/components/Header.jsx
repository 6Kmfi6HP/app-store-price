import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { GithubIcon } from './Icons'

function Header() {
  return (
    <header className="glass-nav">
      <div className="nav-inner">
        <Link className="brand" to="/">
          <img src="/image.png" alt="App Store Price" />
          <span>App Store Price</span>
        </Link>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="icon-button" href="https://github.com/hypooo/app-store-price" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
