import React from 'react'
import './Header.css'

interface HeaderProps {
  favoritesCount: number
  showFavoritesOnly: boolean
  onToggleFavorites: () => void
  darkTheme: boolean
  onToggleTheme: () => void
}

const Header: React.FC<HeaderProps> = ({
  favoritesCount,
  showFavoritesOnly,
  onToggleFavorites,
  darkTheme,
  onToggleTheme
}) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">
            📚 Book Finder
          </h1>
          <p className="app-subtitle">Find Your Next Great Read</p>
        </div>
        
        <div className="header-right">
          <div className="favorites-section">
            <span className="favorites-count">
              ❤️ {favoritesCount} Saved
            </span>
            <button
              className={`favorites-toggle ${showFavoritesOnly ? 'active' : ''}`}
              onClick={onToggleFavorites}
              title={showFavoritesOnly ? 'Show all books' : 'Show favorites only'}
            >
              {showFavoritesOnly ? '📖 All Books' : '❤️ Favorites Only'}
            </button>
          </div>
          
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            title={`Switch to ${darkTheme ? 'light' : 'dark'} theme`}
          >
            {darkTheme ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
      
      <div className="candidate-info">
        <span>Candidate ID: Naukri0925</span>
      </div>
    </header>
  )
}

export default Header
