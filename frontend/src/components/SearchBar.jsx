import { useRef } from 'react'
import { ChevronDownIcon, SearchIcon } from './Icons'

function SearchBar({
  appName,
  areaCode,
  areaList,
  loading,
  error,
  popularWords,
  showPopularWords,
  onAppNameChange,
  onAreaChange,
  onSearch,
  onSelectPopular,
  onInputFocus,
  onInputBlur,
}) {
  const inputRef = useRef(null)

  return (
    <section className="search-panel search-panel-premium">
      <div className="search-grid">
        <div className="select-wrap">
          <span className={`fi fi-${String(areaCode || 'us').toLowerCase()}`} />
          <select className="select-field" value={areaCode} disabled={loading} onChange={(event) => onAreaChange(event.target.value)}>
            {areaList.map((area) => (
              <option key={area.code} value={area.code}>
                {area.name} {String(area.code).toUpperCase()}
              </option>
            ))}
          </select>
          <span className="select-caret"><ChevronDownIcon /></span>
        </div>
        <div className="input-wrap">
          <div className="input-icon"><SearchIcon /></div>
          <input
            ref={inputRef}
            className={`field ${error ? 'field-error' : ''}`}
            value={appName}
            maxLength={20}
            placeholder="搜索应用、游戏..."
            onChange={(event) => onAppNameChange(event.target.value)}
            onFocus={onInputFocus}
            onBlur={onInputBlur}
            onKeyDown={(event) => {
              if (event.key === 'Enter') onSearch()
            }}
          />
          {appName ? (
            <button
              className="clear-button"
              type="button"
              onClick={() => {
                onAppNameChange('')
                inputRef.current?.focus()
              }}
              aria-label="清空输入"
            >
              ×
            </button>
          ) : null}

          {showPopularWords && popularWords.length ? (
            <div className="popular-box popular-box-floating popular-dropdown" onMouseDown={(event) => event.preventDefault()}>
              <div className="popular-title">热门搜索</div>
              <div className="search-tags">
                {popularWords.map((word) => (
                  <button key={word} className="tag-chip" type="button" onClick={() => onSelectPopular(word)}>
                    {word}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <button className="search-button" type="button" disabled={loading} onClick={onSearch}>
          {loading ? <span className="tiny-spinner" /> : '搜索'}
        </button>
      </div>

      {error ? <div className="helper-row error-text search-error-inline">{error}</div> : null}
    </section>
  )
}

export default SearchBar
