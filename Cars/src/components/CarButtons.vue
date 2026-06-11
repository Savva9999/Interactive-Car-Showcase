<script setup>
defineProps({
  price: String
})

defineEmits(['next'])
</script>

<template>
  <div class="bottom">

    <h2>
      OT:
      <span>{{ price }}</span>
      USD
    </h2>

    <div class="buttons">
      <button>Купить</button>

      <button @click="$emit('next')">
        Следующая
      </button>
    </div>

  </div>
</template>