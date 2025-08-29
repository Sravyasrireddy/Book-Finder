import { BookDetails, SearchFilters, SearchResponse } from '../types'

const BASE_URL = 'https://openlibrary.org'

export async function searchBooks(
  query: string, 
  filters: SearchFilters, 
  page: number = 1
): Promise<SearchResponse> {
  const params = new URLSearchParams({
    q: query,
    page: page.toString(),
    limit: '20'
  })

  // Add optional filters
  if (filters.author) {
    params.append('author', filters.author)
  }
  if (filters.year) {
    params.append('first_publish_year', filters.year)
  }
  if (filters.language) {
    params.append('language', filters.language)
  }

  const response = await fetch(`${BASE_URL}/search.json?${params}`)
  
  if (!response.ok) {
    throw new Error(`Failed to search books: ${response.statusText}`)
  }

  const data = await response.json()
  
  return {
    books: data.docs || [],
    total: data.numFound || 0,
    page: page
  }
}

export async function getBookDetails(workId: string): Promise<BookDetails> {
  const response = await fetch(`${BASE_URL}/works/${workId}.json`)
  
  if (!response.ok) {
    throw new Error(`Failed to fetch book details: ${response.statusText}`)
  }

  const data = await response.json()
  
  // Transform the API response to match our BookDetails interface
  return {
    key: data.key,
    title: data.title,
    author_name: data.authors?.map((author: any) => author.name) || [],
    first_publish_year: data.first_publish_year,
    cover_i: data.covers?.[0],
    language: data.languages?.map((lang: any) => lang.key) || [],
    publisher: data.publishers?.map((pub: any) => pub.name) || [],
    subject: data.subjects || [],
    description: data.description?.value || data.description || '',
    subjects: data.subjects || [],
    excerpt: data.excerpts?.[0]?.excerpt || '',
    number_of_pages: data.number_of_pages_median,
    weight: data.weight,
    physical_format: data.physical_format
  }
}
