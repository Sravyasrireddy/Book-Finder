import { useState, useEffect } from 'react'
import { Book } from '../types'

const FAVORITES_STORAGE_KEY = 'book-finder-favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState<Book[]>([])

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (stored) {
      try {
        setFavorites(JSON.parse(stored))
      } catch (error) {
        console.error('Error parsing stored favorites:', error)
        localStorage.removeItem(FAVORITES_STORAGE_KEY)
      }
    }
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const addToFavorites = (book: Book) => {
    setFavorites(prev => {
      // Check if book is already in favorites
      if (prev.some(fav => fav.key === book.key)) {
        return prev
      }
      return [...prev, book]
    })
  }

  const removeFromFavorites = (bookKey: string) => {
    setFavorites(prev => prev.filter(book => book.key !== bookKey))
  }

  const isFavorite = (bookKey: string): boolean => {
    return favorites.some(book => book.key === bookKey)
  }

  const clearFavorites = () => {
    setFavorites([])
  }

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites
  }
}
