import { useState, useEffect } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import BookGrid from './components/BookGrid'
import BookModal from './components/BookModal'
import Pagination from './components/Pagination'
import { useFavorites } from './hooks/useFavorites'
import { useDebouncedSearch } from './hooks/useDebouncedSearch'
import { searchBooks, getBookDetails } from './services/openLibraryService'
import { Book, BookDetails, SearchFilters } from './types'
import './App.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [selectedBook, setSelectedBook] = useState<BookDetails | null>(null)
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [darkTheme, setDarkTheme] = useState(false)

  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useFavorites()
  const { searchTerm, setSearchTerm, debouncedSearchTerm } = useDebouncedSearch(500)

  const [filters, setFilters] = useState<SearchFilters>({
    author: '',
    year: '',
    language: ''
  })

  useEffect(() => {
    if (debouncedSearchTerm.trim()) {
      searchBooksHandler()
    } else {
      setBooks([])
      setTotalPages(0)
    }
  }, [debouncedSearchTerm, filters, currentPage])

  const searchBooksHandler = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await searchBooks(debouncedSearchTerm, filters, currentPage)
      setBooks(response.books)
      setTotalPages(Math.ceil(response.total / 20))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching')
    } finally {
      setLoading(false)
    }
  }

  const handleBookClick = async (book: Book) => {
    try {
      const details = await getBookDetails(book.key)
      setSelectedBook(details)
    } catch (err) {
      console.error('Error fetching book details:', err)
    }
  }

  const handleResetFilters = () => {
    setFilters({ author: '', year: '', language: '' })
    setSearchTerm('')
    setCurrentPage(1)
  }

  const toggleTheme = () => {
    setDarkTheme(!darkTheme)
  }

  const displayedBooks = showFavoritesOnly 
    ? books.filter(book => isFavorite(book.key))
    : books

  return (
    <div className={`app ${darkTheme ? 'dark' : 'light'}`}>
      <Header 
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
        darkTheme={darkTheme}
        onToggleTheme={toggleTheme}
      />
      
      <main className="main-content">
        <SearchBar 
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search for books..."
        />
        
        <Filters 
          filters={filters}
          onFiltersChange={setFilters}
          onReset={handleResetFilters}
        />

        {loading && <div className="loading">Searching for books...</div>}
        
        {error && <div className="error">{error}</div>}
        
        {!loading && !error && displayedBooks.length === 0 && searchTerm && (
          <div className="empty-state">
            <p>No books found. Try adjusting your search terms or filters.</p>
          </div>
        )}

        {!loading && !error && displayedBooks.length > 0 && (
          <>
            <BookGrid 
              books={displayedBooks}
              onBookClick={handleBookClick}
              onFavoriteToggle={(book) => {
                if (isFavorite(book.key)) {
                  removeFromFavorites(book.key)
                } else {
                  addToFavorites(book)
                }
              }}
              isFavorite={isFavorite}
            />
            
            {!showFavoritesOnly && totalPages > 1 && (
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </main>

      {selectedBook && (
        <BookModal 
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          isFavorite={isFavorite(selectedBook.key)}
          onFavoriteToggle={() => {
            if (isFavorite(selectedBook.key)) {
              removeFromFavorites(selectedBook.key)
            } else {
              addToFavorites(selectedBook)}
          }}
        />
      )}
    </div>
  )
}

export default App
