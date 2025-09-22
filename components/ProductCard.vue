<template>
  <div class="product-card">
    <!-- Product Image -->
    <div class="image-container">
      <img
        :src="product.thumbnail"
        :alt="product.title"
        class="product-image"
        loading="lazy"
      />
      <div v-if="product.discountPercentage > 0" class="discount-badge">
        -{{ product.discountPercentage }}%
      </div>
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <!-- Title -->
      <h3 class="product-title">
        {{ product.title }}
      </h3>

      <!-- Brand -->
      <p class="product-brand">
        {{ product.brand }}
      </p>

      <!-- Description -->
      <p class="product-description">
        {{ product.description }}
      </p>

      <!-- Rating -->
      <div class="rating">
        <div class="stars">
          <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= Math.floor(product.rating) }">
            ★
          </span>
        </div>
        <span class="rating-value">{{ product.rating.toFixed(1) }}</span>
      </div>

      <!-- Price -->
      <div class="price-section">
        <span class="price">${{ product.price }}</span>
        <span v-if="product.discountPercentage > 0" class="discount">
          -{{ product.discountPercentage }}%
        </span>
      </div>

      <!-- Stock -->
      <div class="stock">
        <span class="stock-label">В наличии:</span>
        <span class="stock-value" :class="{ 'out-of-stock': product.stock === 0 }">
          {{ product.stock > 0 ? `${product.stock} шт.` : 'Нет в наличии' }}
        </span>
      </div>

      <!-- Action Button -->
      <div class="action-section">
        <NuxtLink
          :to="`/products/${product.id}`"
          class="action-button"
        >
          Подробнее
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

defineProps<Props>()

defineOptions({
  name: 'ProductCard'
})
</script>

<style scoped>
.product-card {
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  overflow: hidden;
  transition: all 0.2s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  border-color: #333;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.image-container {
  position: relative;
  aspect-ratio: 1;
  background: #fafafa;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.discount-badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: #333;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 2px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
}

.product-title {
  font-size: 1.125rem;
  font-weight: 500;
  color: #333;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-brand {
  font-size: 0.875rem;
  color: #666;
  margin: 0;
  font-weight: 400;
}

.product-description {
  font-size: 0.875rem;
  color: #999;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stars {
  display: flex;
  gap: 0.125rem;
}

.star {
  font-size: 0.875rem;
  color: #ddd;
  transition: color 0.2s ease;
}

.star.filled {
  color: #333;
}

.rating-value {
  font-size: 0.875rem;
  color: #666;
  font-weight: 500;
}

.price-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.price {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
}

.discount {
  background: #f5f5f5;
  color: #666;
  padding: 0.25rem 0.5rem;
  border-radius: 2px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stock {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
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

.action-section {
  margin-top: auto;
  padding-top: 0.5rem;
}

.action-button {
  display: block;
  width: 100%;
  padding: 0.75rem 1rem;
  background: #333;
  color: white;
  text-decoration: none;
  text-align: center;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background-color 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.action-button:hover {
  background: #555;
}

@media (max-width: 640px) {
  .product-info {
    padding: 1rem;
  }
  
  .product-title {
    font-size: 1rem;
  }
  
  .price {
    font-size: 1.25rem;
  }
}
</style>