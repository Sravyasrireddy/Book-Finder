import React from 'react'
import { Book } from '../types'
import BookCard from './BookCard'
import './BookGrid.css'

interface BookGridProps {
  books: Book[]
  onBookClick: (book: Book) => void
  onFavoriteToggle: (book: Book) => void
  isFavorite: (bookKey: string) => boolean
}

const BookGrid: React.FC<BookGridProps> = ({
  books,
  onBookClick,
  onFavoriteToggle,
  isFavorite
}) => {
  if (books.length === 0) {
    return null
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          onClick={() => onBookClick(book)}
          onFavoriteToggle={() => onFavoriteToggle(book)}
          isFavorite={isFavorite(book.key)}
        />
      ))}
    </div>
  )
}

export default BookGrid
