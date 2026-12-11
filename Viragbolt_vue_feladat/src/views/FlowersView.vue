<script setup>
import { onMounted } from 'vue'
import { useFlowerStore } from '../stores/flowerStore'
import FlowerCard from '../components/FlowerCard.vue'

const store = useFlowerStore()

onMounted(() => {
  if (!store.loaded) store.loadFlowers()
})

function showDetails(flowerId) {
  console.log(flowerId)
}
</script>

<template>
  <section>
    <div class="d-flex align-items-end justify-content-between mb-4">
      <div>
        <h1 class="mb-0">Virágaink</h1>
      </div>
    </div>

    <div v-if="store.loading" class="text-center py-5">
      <div class="spinner-border text-success" role="status" aria-label="Betöltés"></div>
      <p class="mt-3 mb-0">Virágok betöltése...</p>
    </div>

    <div v-else-if="store.error" class="alert alert-danger" role="alert">
      {{ store.error }}
    </div>

    <div v-else-if="store.flowers.length === 0" class="alert alert-info">
      Jelenleg nincs megjeleníthető virág.
    </div>

    <div v-else class="row g-4">
      <div v-for="flower in store.flowers" :key="flower.id" class="col-12 col-sm-6 col-md-4 col-lg-3">
        <FlowerCard :flower="flower" @details="showDetails" />
      </div>
    </div>
  </section>
</template>