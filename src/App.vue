<script setup lang="ts">
import { ref } from 'vue'
import { VButton } from './index'

const loading = ref(false)
const count = ref(0)

const handleClick = () => {
  count.value++
}

const handleLoadingClick = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">Vue 3 Component Library</h1>

      <div class="space-y-8">
        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Button Types</h2>
          <div class="flex flex-wrap gap-4">
            <VButton type="primary">Primary</VButton>
            <VButton type="secondary">Secondary</VButton>
            <VButton type="success">Success</VButton>
            <VButton type="warning">Warning</VButton>
            <VButton type="danger">Danger</VButton>
            <VButton type="ghost">Ghost</VButton>
          </div>
        </section>

        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Button Sizes</h2>
          <div class="flex flex-wrap items-center gap-4">
            <VButton size="xs">Extra Small</VButton>
            <VButton size="sm">Small</VButton>
            <VButton size="md">Medium</VButton>
            <VButton size="lg">Large</VButton>
            <VButton size="xl">Extra Large</VButton>
          </div>
        </section>

        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Button Shapes</h2>
          <div class="flex flex-wrap gap-4">
            <VButton shape="rounded">Rounded</VButton>
            <VButton shape="pill">Pill</VButton>
            <VButton shape="square">Square</VButton>
          </div>
        </section>

        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Button Variants</h2>
          <div class="flex flex-wrap gap-4">
            <VButton type="primary" outline>Outline</VButton>
            <VButton type="primary" text>Text</VButton>
            <VButton disabled>Disabled</VButton>
            <VButton :loading="loading" @click="handleLoadingClick">
              Click to Load
            </VButton>
          </div>
        </section>

        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Button Slots & Events</h2>
          <div class="space-y-4">
            <div>
              <p class="text-sm text-gray-500 mb-2">Custom Content (Slots):</p>
              <VButton>
                <span class="flex items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                  Custom Icon
                </span>
              </VButton>
            </div>

            <div>
              <p class="text-sm text-gray-500 mb-2">Click Event Test:</p>
              <div class="flex items-center gap-4">
                <VButton @click="handleClick">
                  Clicked {{ count }} times
                </VButton>
                <span class="text-gray-600">Count: {{ count }}</span>
              </div>
            </div>
          </div>
        </section>

        <section class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-xl font-semibold text-gray-700 mb-4">Block Button</h2>
          <VButton block type="primary">
            Full Width Button
          </VButton>
        </section>
      </div>
    </div>
  </div>
</template>
