<template>
  <div class="catalog-page">
    <header class="page-header">
      <div class="container">
        <h1 class="main-title">Каталог товаров</h1>
        <p class="main-subtitle">Откройте для себя удивительные товары</p>
      </div>
    </header>

    <div class="filters-section">
      <div class="container">
        <div class="filters-container">
          <div class="filter-group">
            <label for="search" class="filter-label">Поиск товаров</label>
            <input
              id="search"
              v-model="searchQuery"
              type="text"
              placeholder="Введите название товара..."
              class="filter-input"
              @input="handleSearch"
            />
          </div>

          <div class="filter-group">
            <label for="category" class="filter-label">Категория</label>
            <select
              id="category"
              v-model="selectedCategory"
              class="filter-select"
              @change="handleCategoryChange"
            >
              <option value="">Все категории</option>
              <option
                v-for="category in categories"
                :key="category"
                :value="category"
              >
                {{ category }}
              </option>
            </select>
          </div>

          <div class="filter-group">
            <button
              @click="handleResetFilters"
              class="reset-button"
            >
              Сбросить
            </button>
          </div>
        </div>
        
      </div>
    </div>

    <div v-if="isLoading && (!products || products.length === 0)" class="loading-section">
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <p class="loading-text">Загружаем товары...</p>
      </div>
    </div>

    <div v-if="error" class="error-section">
      <div class="container">
        <div class="error-card">
          <h3 class="error-title">Ошибка загрузки</h3>
          <p class="error-message">{{ error }}</p>
        </div>
      </div>
    </div>

    <!-- Products Grid -->
    <div v-if="!isLoading || (products && products.length > 0)" class="products-section">
      <div class="container">
        <div v-if="!filteredProducts || filteredProducts.length === 0" class="empty-state">
          <h3 class="empty-title">Товары не найдены</h3>
          <p class="empty-text">Попробуйте изменить параметры поиска</p>
          <button @click="handleResetFilters" class="empty-button">
            Сбросить фильтры
          </button>
        </div>

        <div v-else class="products-grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            class="product-card"
          />
        </div>

        <div v-if="hasMoreProducts && !isLoading" class="load-more-section">
          <button
            @click="handleLoadMore"
            class="load-more-button"
          >
            Загрузить еще
          </button>
        </div>

        <div v-if="isLoading && products && products.length > 0" class="loading-more">
          <div class="loading-spinner-small"></div>
          <p class="loading-more-text">Загружаем еще товары...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProductsStore } from '~/stores/products'

const productsStore = useProductsStore()

const products = computed(() => productsStore.products)
const categories = computed(() => productsStore.categories)
const searchQuery = computed({
  get: () => productsStore.searchQuery,
  set: (value: string) => productsStore.setSearchQuery(value)
})
const selectedCategory = computed({
  get: () => productsStore.selectedCategory,
  set: (value: string) => productsStore.setSelectedCategory(value)
})
const filteredProducts = computed(() => productsStore.filteredProducts)
const isLoading = computed(() => productsStore.isLoading)
const error = computed(() => productsStore.error)


const hasMoreProducts = computed(() => {
  return (products.value?.length || 0) < 1000
})

const handleSearch = () => {
  productsStore.setSearchQuery(searchQuery.value)
}

const handleCategoryChange = () => {
  productsStore.setSelectedCategory(selectedCategory.value)
}

const handleResetFilters = () => {
  productsStore.resetFilters()
}

const handleLoadMore = () => {
  productsStore.loadMoreProducts()
}

onMounted(async () => {
  try {
    useHead({
      title: 'Загрузка... | Каталог товаров'
    })
    
    await Promise.all([
      productsStore.fetchProducts(),
      productsStore.fetchCategories()
    ])
    
    useHead({
      title: `Каталог товаров (${products.value?.length || 0} товаров)`
    })
  } catch (err) {
    useHead({
      title: 'Ошибка | Каталог товаров'
    })
  }
})
</script>

<style scoped>
.catalog-page {
  min-height: 100vh;
  background: #fafafa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-header {
  background: white;
  border-bottom: 1px solid #e5e5e5;
  padding: 4rem 0;
  text-align: center;
}

.main-title {
  font-size: 3rem;
  font-weight: 300;
  color: #2c2c2c;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.main-subtitle {
  font-size: 1.125rem;
  color: #666;
  font-weight: 400;
}

.filters-section {
  background: white;
  border-bottom: 1px solid #e5e5e5;
  padding: 2rem 0;
}

.filters-container {
  display: grid;
  grid-template-columns: 2fr 1fr auto;
  gap: 2rem;
  align-items: end;
}

@media (max-width: 768px) {
  .filters-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.filter-input,
.filter-select {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  background: white;
  color: #333;
  transition: border-color 0.2s ease;
  outline: none;
}

.filter-select {
  padding-right: 2.5rem;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 1rem;
  appearance: none;
}

.filter-input:focus,
.filter-select:focus {
  border-color: #333;
}

.filter-input::placeholder {
  color: #999;
}

.reset-button {
  padding: 0.75rem 1.5rem;
  background: #f5f5f5;
  color: #666;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  outline: none;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.reset-button:hover {
  background: #e5e5e5;
  color: #333;
}

.reset-button:focus {
  border-color: #333;
}


.loading-section {
  padding: 4rem 0;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
}

.loading-spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid #e5e5e5;
  border-top: 2px solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

.loading-text {
  font-size: 1rem;
  font-weight: 400;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-section {
  padding: 2rem 0;
}

.error-card {
  background: #fafafa;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  padding: 2rem;
  text-align: center;
  max-width: 400px;
  margin: 0 auto;
}

.error-title {
  font-size: 1.25rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 0.5rem;
}

.error-message {
  color: #666;
  font-size: 0.875rem;
}

.products-section {
  padding: 3rem 0;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.empty-title {
  font-size: 1.5rem;
  font-weight: 400;
  color: #333;
  margin-bottom: 0.5rem;
}

.empty-text {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1rem;
}

.empty-button {
  padding: 0.75rem 1.5rem;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.empty-button:hover {
  background: #555;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

@media (max-width: 640px) {
  .products-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.product-card {
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.load-more-section {
  text-align: center;
  margin-top: 2rem;
}

.load-more-button {
  padding: 1rem 2rem;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.load-more-button:hover {
  background: #555;
}

.loading-more {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  color: #666;
}

.loading-spinner-small {
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid #e5e5e5;
  border-top: 2px solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-more-text {
  font-size: 0.875rem;
  font-weight: 400;
}

@media (max-width: 640px) {
  .main-title {
    font-size: 2rem;
  }
  
  .main-subtitle {
    font-size: 1rem;
  }
  
  .page-header {
    padding: 2rem 0;
  }
  
  .filters-section {
    padding: 1.5rem 0;
  }
  
  .products-section {
    padding: 2rem 0;
  }
}
</style>