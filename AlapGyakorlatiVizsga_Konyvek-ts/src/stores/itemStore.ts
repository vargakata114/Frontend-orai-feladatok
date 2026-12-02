import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface BookItem {
  id: string | number
  title: string
  author: string
  cover?: string
  description?: string
  ratings?: number
}

const API_URL = 'http://localhost:3000/books'

export const useItemStore = defineStore('items', () => {
  const items = ref<BookItem[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string>('')

  async function loadItems(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('HTTP ' + response.status)
      items.value = (await response.json()) as BookItem[]
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : String(e)
      error.value = 'Az adatok betöltése nem sikerült: ' + message
    } finally {
      loading.value = false
    }
  }

  // Szám és szöveges azonosítóval is működik (String összehasonlítás).
  function findById(id: string | number): BookItem | null {
    return items.value.find((item) => String(item.id) === String(id)) ?? null
  }

  return { items, loading, error, loadItems, findById }
})
