<script setup>
import CarSpecs from './CarSpecs.vue'
import CarDescription from './CarDescription.vue'
import CarButtons from './CarButtons.vue'

defineProps({
  car: Object
})

defineEmits(['next'])
</script>

<template>
  <div class="infoContainer">

    <div class="top">
      <h1>{{ car.name }}</h1>

      <img
        :src="car.logo"
        class="logo"
      >
    </div>

    <CarSpecs :specs="car.specs" />

    <CarDescription
      :description="car.description"
    />

    <CarButtons
      :price="car.price"
      @next="$emit('next')"
    />

  </div>
</template>