<template>
  <div class="app">
    <Head>
      <Title>Каталог товаров</Title>
      <Meta name="description" content="Современный каталог товаров с фильтрацией и поиском" />
      <Link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <Link rel="alternate icon" href="/favicon.ico" />
    </Head>
    <NuxtPage />
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  background: #fafafa;
}

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f5f5f5;
}

::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #999;
}

::selection {
  background: #333;
  color: white;
}

::-moz-selection {
  background: #333;
  color: white;
}

*:focus {
  outline: 1px solid #333;
  outline-offset: 2px;
}

.btn:focus {
  outline: 1px solid #333;
  outline-offset: 2px;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #333;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.hover-lift {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

@media (max-width: 640px) {
  .container {
    padding: 0 1rem;
  }
}
</style>