import { useEffect, useRef, useState } from 'react'
import { MonitorIcon, MoonIcon, SunIcon } from './Icons'
import { useTheme } from '../hooks/useTheme'

const options = [
  { value: 'system', label: '跟随系统', icon: <MonitorIcon /> },
  { value: 'light', label: '浅色模式', icon: <SunIcon /> },
  { value: 'dark', label: '深色模式', icon: <MoonIcon /> },
]

function ThemeToggle() {
  const { mode, resolvedMode, setMode } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (event) => {
      if (!ref.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="theme-toggle" ref={ref}>
      <button className="theme-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="切换主题">
        {resolvedMode === 'dark' ? <MoonIcon /> : <SunIcon />}
      </button>
      {open ? (
        <div className="theme-menu">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={mode === option.value ? 'active' : ''}
              onClick={() => {
                setMode(option.value)
                setOpen(false)
              }}
            >
              {option.icon}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default ThemeToggle
