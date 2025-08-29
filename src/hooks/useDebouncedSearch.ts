import { useState, useEffect } from 'react'

export function useDebouncedSearch(delay: number) {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [searchTerm, delay])

  return {
    searchTerm,
    setSearchTerm,
    debouncedSearchTerm
  }
}
