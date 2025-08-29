import React from 'react'
import { Book } from '../types'
import './BookCard.css'

interface BookCardProps {
  book: Book
  onClick: () => void
  onFavoriteToggle: () => void
  isFavorite: boolean
}

const BookCard: React.FC<BookCardProps> = ({
  book,
  onClick,
  onFavoriteToggle,
  isFavorite
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onFavoriteToggle()
  }

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : '/placeholder-cover.jpg'

  const authorText = book.author_name?.join(', ') || 'Unknown Author'
  const yearText = book.first_publish_year || 'Unknown Year'

  return (
    <div className="book-card" onClick={onClick}>
      <div className="book-cover">
        <img
          src={coverUrl}
          alt={`Cover of ${book.title}`}
          className="cover-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = '/placeholder-cover.jpg'
          }}
        />
        <button
          className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
          onClick={handleFavoriteClick}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="book-info">
        <h3 className="book-title" title={book.title}>
          {book.title}
        </h3>
        <p className="book-author" title={authorText}>
          {authorText}
        </p>
        <p className="book-year">
          {yearText}
        </p>
      </div>
    </div>
  )
}

export default BookCard
