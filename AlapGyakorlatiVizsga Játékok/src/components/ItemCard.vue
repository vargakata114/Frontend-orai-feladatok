<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: { type: Object, required: true }
})

const emit = defineEmits(['details'])

const id = computed(() => props.item.id)
const title = computed(() => props.item.title)
const cover = computed(() => props.item.cover)
</script>

<template>
  <div class="card h-100 shadow-sm">
    <img v-if="cover" :src="cover" :alt="title" class="card-img-top object-fit-cover" style="height: 250px;" />
    <div v-else class="bg-secondary-subtle text-center p-5 text-muted">Nincs borítókép</div>

    <div class="card-body d-flex flex-column">
      <h5 class="card-title mb-1">{{ title }}</h5>

      <RouterLink :to="'/games/' + id" class="btn btn-primary mt-auto w-100" @click="emit('details', id)">
        Részletek
      </RouterLink>
    </div>
  </div>
</template>
