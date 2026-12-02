<script setup lang="ts">
import type { BookItem } from '../stores/itemStore'

defineProps<{
  item: BookItem
}>()
</script>

<template>
  <section class="card card-body mt-4">
    <h2>{{ item.title }}</h2>
    <p class="text-muted mb-2">Szerző: {{ item.author }}</p>
    <p v-if="item.description">{{ item.description }}</p>
  </section>
</template>
