export interface Product {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}

export interface Category {
  slug: string
  name: string
  url: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface CategoriesResponse {
  categories: Category[]
}

export interface ProductsState {
  products: Product[]
  categories: string[]
  searchQuery: string
  selectedCategory: string
  currentPage: number
  totalPages: number
  isLoading: boolean
  error: string | null
}

export interface PaginationParams {
  skip: number
  limit: number
  category?: string
  search?: string
}
