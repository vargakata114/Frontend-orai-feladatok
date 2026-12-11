<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useFlowerStore } from '../stores/flowerStore'

const route = useRoute()
const store = useFlowerStore()

const flowerId = computed(() => route.params.id)
const flower = computed(() => store.findById(flowerId.value))

onMounted(() => {
  if (!store.loaded) store.loadFlowers()
})

watch(flowerId, () => {
  if (!store.loaded && !store.loading) store.loadFlowers()
})

const typeName = computed(() => {
  if (flower.value?.type === 'cut') return 'Vágott virág'
  if (flower.value?.type === 'potted') return 'Cserepes növény'
  return 'Növény'
})

const stockText = computed(() => {
  const stock = Number(flower.value?.stock ?? 0)
  if (stock <= 0) return 'Elfogyott'
  if (stock <= 5) return `Már csak ${stock} db`
  return `Készleten: ${stock} db`
})

const stockClass = computed(() => {
  const stock = Number(flower.value?.stock ?? 0)
  if (stock <= 0) return 'text-bg-danger'
  if (stock <= 5) return 'text-bg-warning'
  return 'text-bg-success'
})

const formattedPrice = computed(() => {
  const price = Number(flower.value?.price)
  return Number.isFinite(price) ? `${price.toLocaleString('hu-HU')} Ft` : ''
})

function addToCart() {
  if (flower.value && Number(flower.value.stock) > 0) {
    window.alert(`${flower.value.name} a kosárba került.`)
  }
}
</script>

<template>
  <div v-if="store.loading" class="text-center py-5">
    <div class="spinner-border text-success" role="status" aria-label="Betöltés"></div>
    <p class="mt-3">Virág adatainak betöltése...</p>
  </div>

  <div v-else-if="store.error" class="alert alert-danger" role="alert">
    {{ store.error }}
  </div>

  <div v-else-if="flower" class="card detail-card border-0 shadow-sm">
    <div class="row g-0">
      <div class="col-md-5 p-3 p-md-4">
        <img :src="flower.photo" :alt="flower.name || 'Virág'" class="detail-photo rounded-3" />
      </div>

      <div class="col-md-7">
        <div class="card-body p-3 p-md-4 h-100 d-flex flex-column">
          <div>
            <h1 class="h2 mb-1">{{ flower.name }}</h1>
            <p class="text-muted mb-3">{{ typeName }}</p>

            <p class="fs-4 fw-semibold text-primary mb-2">{{ formattedPrice }}</p>
            <p class="mb-3">
              <span class="badge" :class="stockClass">{{ stockText }}</span>
            </p>

            <div class="mb-3">
              <strong class="me-2">Színek:</strong>
              <template v-if="Array.isArray(flower.colors) && flower.colors.length">
                <span v-for="color in flower.colors" :key="color" class="badge rounded-pill text-bg-light border me-1 mb-1">
                  {{ color }}
                </span>
              </template>
              <span v-else class="text-muted">nincs megadva</span>
            </div>

            <div class="form-check mb-3">
              <input id="fragrant" class="form-check-input" type="checkbox" :checked="flower.fragrant === true" disabled />
              <label class="form-check-label" for="fragrant">Illatos</label>
            </div>

            <h2 class="h5">Leírás</h2>
            <p class="text-secondary">{{ flower.description || 'Nincs leírás' }}</p>
          </div>

          <div class="d-flex flex-wrap gap-2 mt-auto pt-3 border-top">
            <RouterLink to="/flowers" class="btn btn-secondary">Vissza a virágokhoz</RouterLink>
            <button class="btn btn-primary" :disabled="Number(flower.stock) <= 0" @click="addToCart">
              Kosárba
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="alert alert-warning text-center mt-4">
    A keresett virág nem található (ID: {{ flowerId }}).
    <div class="mt-3">
      <RouterLink to="/flowers" class="btn btn-secondary">Vissza a virágokhoz</RouterLink>
    </div>
  </div>
</template>