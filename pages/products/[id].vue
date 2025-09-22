<template>
  <div class="product-page">
    <div v-if="isLoading" class="loading-container">
      <div class="loading-spinner"></div>
      <p class="loading-text">Загружаем товар...</p>
    </div>

    <div v-else-if="error" class="error-container">
      <div class="error-card">
        <h3 class="error-title">Ошибка загрузки</h3>
        <p class="error-message">{{ error }}</p>
      </div>
    </div>

    <!-- Product Details -->
    <div v-else-if="product" class="product-container">
      <div class="back-section">
        <NuxtLink to="/" class="back-button">
          ← Назад к каталогу
        </NuxtLink>
      </div>

      <div class="product-content">
        <div class="image-section">
          <div class="main-image-wrapper">
            <img
              :src="selectedImage || product.thumbnail"
              :alt="product.title"
              class="main-image"
            />
            <div v-if="product.discountPercentage > 0" class="discount-badge">
              -{{ product.discountPercentage }}%
            </div>
          </div>
          
          <div v-if="product.images.length > 1" class="gallery">
            <div
              v-for="(image, index) in product.images.slice(0, 4)"
              :key="index"
              class="gallery-item"
              :class="{ active: selectedImage === image }"
              @click="selectedImage = image"
            >
              <img :src="image" :alt="`${product.title} - ${index + 1}`" />
            </div>
          </div>
        </div>

        <div class="details-section">
          <div class="product-header">
            <h1 class="product-title">{{ product.title }}</h1>
            <div class="product-subtitle">
              <span class="brand">{{ product.brand }}</span>
              <span class="category">{{ product.category }}</span>
            </div>
          </div>

          <div class="rating">
            <div class="stars">
              <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= Math.floor(product.rating) }">
                ★
              </span>
            </div>
            <span class="rating-text">{{ product.rating.toFixed(1) }} из 5</span>
          </div>

          <div class="price">
            <span class="price-amount">${{ product.price }}</span>
            <span v-if="product.discountPercentage > 0" class="discount">
              -{{ product.discountPercentage }}%
            </span>
          </div>

          <div class="stock">
            <span class="stock-label">В наличии:</span>
            <span class="stock-value" :class="{ 'out-of-stock': product.stock === 0 }">
              {{ product.stock > 0 ? `${product.stock} шт.` : 'Нет в наличии' }}
            </span>
          </div>

          <div class="description">
            <h3>Описание</h3>
            <p>{{ product.description }}</p>
          </div>

          <div class="qr-section">
            <h3>QR код</h3>
            <div class="qr-container">
              <div class="qr-wrapper">
                <canvas ref="qrCanvas" width="200" height="200"></canvas>
              </div>
              <p class="qr-text">Сканируйте для быстрого доступа</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'
import type { Product } from '~/types'

const route = useRoute()
const productId = computed(() => Number(route.params.id))

const product = ref<Product | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const selectedImage = ref('')
const qrCanvas = ref<HTMLCanvasElement | null>(null)

const generateQR = async () => {
  if (!product.value || !qrCanvas.value) return

  try {
    const productUrl = `${window.location.origin}/products/${product.value.id}`
    
    await QRCode.toCanvas(qrCanvas.value, productUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })
  } catch (err) {
  }
}

const fetchProduct = async (id: number) => {
  try {
    const config = useRuntimeConfig()
    const product = await $fetch<Product>(`${config.public.apiBase}/products/${id}`)
    return product
  } catch (err) {
    return null
  }
}

onMounted(async () => {
  try {
    isLoading.value = true
    error.value = null

    useHead({
      title: 'Загрузка... | Каталог товаров'
    })

    const fetchedProduct = await fetchProduct(productId.value)
    
    if (fetchedProduct) {
      product.value = fetchedProduct
      selectedImage.value = fetchedProduct.thumbnail
      
      useHead({
        title: `${fetchedProduct.title} | Каталог товаров`
      })
      
      await nextTick()
      setTimeout(() => {
        generateQR()
      }, 100)
    } else {
      error.value = 'Товар не найден'
      useHead({
        title: 'Товар не найден | Каталог товаров'
      })
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Ошибка загрузки товара'
    useHead({
      title: 'Ошибка | Каталог товаров'
    })
  } finally {
    isLoading.value = false
  }
})

watch(product, () => {
  if (product.value) {
    nextTick(() => {
      setTimeout(() => {
        generateQR()
      }, 100)
    })
  }
})
</script>

<style scoped>
.product-page {
  min-height: 100vh;
  background: #fafafa;
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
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

.error-container {
  display: flex;
  justify-content: center;
  padding: 2rem;
}

.error-card {
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  padding: 2rem;
  text-align: center;
  max-width: 400px;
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

.product-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.back-section {
  margin-bottom: 2rem;
}

.back-button {
  display: inline-block;
  padding: 0.75rem 1rem;
  background: white;
  color: #666;
  text-decoration: none;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.back-button:hover {
  background: #f5f5f5;
  color: #333;
  border-color: #ddd;
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  padding: 2rem;
}

@media (max-width: 768px) {
  .product-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.5rem;
  }
}

.image-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-image-wrapper {
  position: relative;
  aspect-ratio: 1;
  background: #fafafa;
  border-radius: 4px;
  overflow: hidden;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.main-image:hover {
  transform: scale(1.05);
}

.discount-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #333;
  color: white;
  padding: 0.5rem 0.75rem;
  border-radius: 2px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.gallery-item {
  aspect-ratio: 1;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s ease;
  background: #fafafa;
}

.gallery-item:hover {
  border-color: #ddd;
}

.gallery-item.active {
  border-color: #333;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.details-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.product-header {
  margin-bottom: 0.5rem;
}

.product-title {
  font-size: 2.5rem;
  font-weight: 300;
  color: #333;
  margin-bottom: 1rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.product-subtitle {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  font-size: 1rem;
  color: #666;
  font-weight: 400;
}

.category {
  background: #f5f5f5;
  color: #666;
  padding: 0.25rem 0.75rem;
  border-radius: 2px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.stars {
  display: flex;
  gap: 0.25rem;
}

.star {
  font-size: 1.25rem;
  color: #ddd;
  transition: color 0.2s ease;
}

.star.filled {
  color: #333;
}

.rating-text {
  color: #666;
  font-weight: 400;
  font-size: 1rem;
}

.price {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.price-amount {
  font-size: 3rem;
  font-weight: 300;
  color: #333;
  letter-spacing: -0.02em;
}

.discount {
  background: #f5f5f5;
  color: #666;
  padding: 0.5rem 1rem;
  border-radius: 2px;
  font-size: 1rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stock {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
}

.stock-label {
  color: #666;
}

.stock-value {
  color: #333;
  font-weight: 500;
}

.stock-value.out-of-stock {
  color: #999;
}

.description {
  background: #fafafa;
  padding: 1.5rem;
  border-radius: 4px;
  border: 1px solid #e5e5e5;
}

.description h3 {
  font-size: 1.125rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.description p {
  color: #666;
  line-height: 1.6;
  font-size: 0.875rem;
}

.qr-section {
  background: #fafafa;
  padding: 1.5rem;
  border-radius: 4px;
  border: 1px solid #e5e5e5;
  text-align: center;
}

.qr-section h3 {
  font-size: 1.125rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.qr-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.qr-wrapper {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e5e5e5;
}

.qr-text {
  color: #666;
  font-size: 0.875rem;
}

@media (max-width: 640px) {
  .product-title {
    font-size: 2rem;
  }
  
  .price-amount {
    font-size: 2.5rem;
  }
  
  .product-subtitle {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>