import React, { useEffect } from 'react'
import { BookDetails } from '../types'
import './BookModal.css'

interface BookModalProps {
  book: BookDetails
  onClose: () => void
  isFavorite: boolean
  onFavoriteToggle: () => void
}

const BookModal: React.FC<BookModalProps> = ({
  book,
  onClose,
  isFavorite,
  onFavoriteToggle
}) => {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : '/placeholder-cover.jpg'

  const authorText = book.author_name?.join(', ') || 'Unknown Author'
  const yearText = book.first_publish_year || 'Unknown Year'
  const languageText = book.language?.join(', ') || 'Unknown'
  const publisherText = book.publisher?.join(', ') || 'Unknown'

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>
        
        <div className="modal-body">
          <div className="modal-cover">
            <img
              src={coverUrl}
              alt={`Cover of ${book.title}`}
              className="modal-cover-image"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = '/placeholder-cover.jpg'
              }}
            />
            <button
              className={`modal-favorite-button ${isFavorite ? 'favorited' : ''}`}
              onClick={onFavoriteToggle}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>
          
          <div className="modal-info">
            <h2 className="modal-title">{book.title}</h2>
            
            <div className="modal-meta">
              <p><strong>Author:</strong> {authorText}</p>
              <p><strong>Year:</strong> {yearText}</p>
              <p><strong>Language:</strong> {languageText}</p>
              {publisherText !== 'Unknown' && (
                <p><strong>Publisher:</strong> {publisherText}</p>
              )}
              {book.number_of_pages && (
                <p><strong>Pages:</strong> {book.number_of_pages}</p>
              )}
              {book.physical_format && (
                <p><strong>Format:</strong> {book.physical_format}</p>
              )}
            </div>
            
            {book.description && (
              <div className="modal-description">
                <h3>Description</h3>
                <p>{book.description}</p>
              </div>
            )}
            
            {book.subjects && book.subjects.length > 0 && (
              <div className="modal-subjects">
                <h3>Subjects</h3>
                <div className="subjects-tags">
                  {book.subjects.slice(0, 10).map((subject, index) => (
                    <span key={index} className="subject-tag">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {book.excerpt && (
              <div className="modal-excerpt">
                <h3>Excerpt</h3>
                <p>{book.excerpt}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookModal
