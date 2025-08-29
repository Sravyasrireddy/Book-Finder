export interface Book {
  key: string
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
  language?: string[]
  publisher?: string[]
  subject?: string[]
}

export interface BookDetails extends Book {
  description?: string
  subjects?: string[]
  excerpt?: string
  number_of_pages?: number
  weight?: string
  physical_format?: string
}

export interface SearchFilters {
  author: string
  year: string
  language: string
}

export interface SearchResponse {
  books: Book[]
  total: number
  page: number
}
