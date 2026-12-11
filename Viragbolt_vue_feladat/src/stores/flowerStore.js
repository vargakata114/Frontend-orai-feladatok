import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'http://localhost:3000/flowers'

export const useFlowerStore = defineStore('flowers', () => {
  const flowers = ref([])
  const loading = ref(false)
  const error = ref('')
  const loaded = ref(false)

  async function loadFlowers() {
    loading.value = true
    error.value = ''
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const data = await response.json()
      flowers.value = Array.isArray(data) ? data : []
      loaded.value = true
    } catch (e) {
      error.value = 'Az adatok betöltése nem sikerült. Ellenőrizd, hogy fut-e a JSON szerver!'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  function findById(id) {
    return flowers.value.find((flower) => String(flower.id) === String(id)) ?? null
  }

  return { flowers, loading, error, loaded, loadFlowers, findById }
})