<script setup>
defineProps({
  flower: { type: Object, required: true }
})
const emit = defineEmits(['details'])
</script>

<template>
  <div class="card flower-card h-100 shadow-sm border-0">
    <img
      :src="flower.photo"
      :alt="flower.name || 'Virág'"
      class="card-img-top flower-photo"
    />
    <div class="card-body d-flex flex-column">
      <h2 class="h5 card-title">{{ flower.name }}</h2>
      <RouterLink
        :to="'/flowers/' + flower.id"
        class="btn btn-primary mt-auto"
        @click="emit('details', flower.id)"
      >
        Részletek
      </RouterLink>
    </div>
  </div>
</template>