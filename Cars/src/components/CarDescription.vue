<script setup>
defineProps({
  description: String
})
</script>

<template>
  <div class="description">
    <p>{{ description }}</p>
  </div>
</template>