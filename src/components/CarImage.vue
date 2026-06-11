<script setup>
defineProps({
  image: String,
  bottom: String
})
</script>

<template>
  <img
    :src="image"
    class="redcar"
    :style="{ bottom }"
  >
</template>