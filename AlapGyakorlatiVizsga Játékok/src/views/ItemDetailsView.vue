<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useItemStore } from '../stores/itemStore'

const route = useRoute()
const id = route.params.id

const itemStore = useItemStore()

onMounted(() => {
  if (itemStore.items.length === 0) {
    itemStore.loadItems()
  }
})

const item = computed(() => itemStore.findById(id))

const yearsAgo = computed( () => new Date().getFullYear() - item.value.releaseYear)

const barColor = computed(() => {
  const r = item.value.rating
  return r >= 8 ? 'bg-success' : r >= 6 ? 'bg-warning' : 'bg-danger'
})

const rating = computed(() => item.value?.rating || 4.5)

const ratingPercentage = computed(() => rating.value * 20)
</script>

<template>
  <div v-if="itemStore.loading" class="text-center p-5">
    <div class="spinner-border text-primary" role="status"></div>
    <p class="mt-2">Játék adatainak betöltése...</p>
  </div>

  <div v-else-if="itemStore.error" class="alert alert-danger mt-4" role="alert">
    {{ itemStore.error }}
  </div>

  <section v-else-if="item" class="card card-body mt-4 shadow border-0">
    <div class="row g-4 p-2">

      <div class="col-md-3 text-center">
        <img v-if="item.cover" :src="item.cover" :alt="item.title" class="img-fluid rounded shadow-sm w-100" style="max-height: 380px; object-fit: contain;" />
      </div>
      

      <div class="col-md-9 d-flex flex-column justify-content-between">
        <div>
          <h1 class="display-6 fw-normal mb-1">{{ item.brand }}</h1>
          <p class="fs-5 text-muted mb-4">{{ item.model }}</p>
          

          <div class="card mb-4 bg-light border-light-subtle">
            <div class="card-header bg-transparent py-2 border-0 text-muted small">Játék adatai</div>
            <div class="card-body py-2 border-top border-light-subtle">
              <div class="row">
                <div class="col-sm-6 mb-2 mb-sm-0">
                  <strong>Azonosító:</strong> {{ item.id }}
                </div>
                <div class="col-sm-6">
                  <strong>Kiadó:</strong> {{ item.developer }}
                </div>
                <div class="col-sm-6">
                  <strong>Tipusa:</strong> {{ item.genre }}
                </div>
                <div class="col-sm-6">
                  <strong>Kiadás Év:</strong> {{ item.releaseYear }}
                </div>
                <div class="col-sm-6">
                  <strong>Ára:</strong> {{ item.price }}
                </div>
              </div>
            </div>
          </div>


          <h4 class="h5 fw-bold mb-2">Leírás</h4>
          <p class="text-secondary lh-base mb-4 fs-6 text-justify">
            {{ item.description }}
          </p>

          <p class="mb-2">
            <span class="badge text-bg-secondary">{{ item.genre }}</span>
            <span class="ms-2">{{ item.releaseYear }}( {{ yearsAgo }}  éve jelent meg)</span>
          </p>

          <p class="fs-3 fw-bold mb-3">
            <span v-if="item.price === 0" class="badge text-bg-success fs-6">Ingyenes</span>
            <span v-else>{{ item.price.toLocaleString('hu-HU') }} Ft</span>
          </p>

          <h4 class="h5 fw-bold mb-2">Értékelések</h4>
          <div class="d-flex align-items-center mb-1">
            <span class="fw-bold me-3">{{ rating }}/5</span>
            

            <div class="progress flex-grow-1 bg-secondary-subtle rounded-1" style="height: 24px;">
              <div 
                class="progress-bar" :class="barColor"
                :style="{ width: item.rating * 10 + '%'}">
                {{ rating }}/10
              </div>
            </div>
          </div>
          <p class="text-muted small mb-4">Több mint 10 millió tulajdonos értékelése alapján</p>
        </div>


        <div class="d-flex gap-2 pt-3 border-top border-light-subtle">
          <RouterLink to="/games" class="btn btn-secondary px-4">
            Vissza a Játékokhoz
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <div v-else class="alert alert-warning mt-4 text-center">
    A keresett Játék nem található (ID: {{ id }}).
  </div>
</template>
