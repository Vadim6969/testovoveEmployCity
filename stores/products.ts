import { defineStore } from 'pinia'
import type { Product, ProductsState, PaginationParams } from '~/types'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<string[]>([])
  const searchQuery = ref('')
  const selectedCategory = ref('')
  const currentPage = ref(1)
  const totalPages = ref(0)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const filteredProducts = computed(() => {
    let filtered = products.value || []

    if (selectedCategory.value) {
      filtered = filtered.filter(product => 
        product?.category?.toLowerCase() === selectedCategory.value.toLowerCase()
      )
    }

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(product =>
        product?.title?.toLowerCase().includes(query) ||
        product?.description?.toLowerCase().includes(query) ||
        product?.brand?.toLowerCase().includes(query)
      )
    }

    return filtered
  })

  const productsPerPage = 12

  const fetchProducts = async (params?: PaginationParams) => {
    try {
      isLoading.value = true
      error.value = null

      const config = useRuntimeConfig()
      const { skip = 0, limit = 100, category, search } = params || {}

      let url = `${config.public.apiBase}/products`
      const queryParams = new URLSearchParams()

      if (skip > 0) queryParams.append('skip', skip.toString())
      if (limit !== 100) queryParams.append('limit', limit.toString())
      if (category) queryParams.append('category', category)
      if (search) queryParams.append('search', search)

      if (queryParams.toString()) {
        url += `?${queryParams.toString()}`
      }

      const response = await $fetch<{
        products: Product[]
        total: number
        skip: number
        limit: number
      }>(url)

      if (params?.skip === 0 || !params) {
        products.value = response.products || []
      } else {
        products.value = [...(products.value || []), ...(response.products || [])]
      }

      totalPages.value = Math.ceil((response.total || 0) / productsPerPage)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ошибка загрузки товаров'
    } finally {
      isLoading.value = false
    }
  }

  const fetchCategories = async () => {
    try {
      const config = useRuntimeConfig()
      const url = `${config.public.apiBase}/products/categories`
      
      const response = await $fetch<Array<{slug: string, name: string, url: string}>>(url)
      
      if (Array.isArray(response)) {
        categories.value = response.map(category => category.name)
      } else {
        categories.value = []
      }
    } catch (err) {
      categories.value = []
    }
  }

  const fetchProductById = async (id: number): Promise<Product | null> => {
    try {
      const config = useRuntimeConfig()
      const product = await $fetch<Product>(`${config.public.apiBase}/products/${id}`)
      return product
    } catch (err) {
      return null
    }
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
    currentPage.value = 1
  }

  const setSelectedCategory = (category: string) => {
    selectedCategory.value = category
    currentPage.value = 1
  }

  const setCurrentPage = (page: number) => {
    currentPage.value = page
  }

  const loadMoreProducts = async () => {
    if (isLoading.value) return
    
    const skip = products.value.length
    await fetchProducts({ skip, limit: productsPerPage })
  }

  const resetFilters = () => {
    searchQuery.value = ''
    selectedCategory.value = ''
    currentPage.value = 1
  }

  return {
    products,
    categories,
    searchQuery,
    selectedCategory,
    currentPage,
    totalPages,
    isLoading,
    error,
    
    filteredProducts,
    
    fetchProducts,
    fetchCategories,
    fetchProductById,
    setSearchQuery,
    setSelectedCategory,
    setCurrentPage,
    loadMoreProducts,
    resetFilters
  }
})