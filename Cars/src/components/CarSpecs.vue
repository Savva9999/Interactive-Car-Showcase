<script setup>
defineProps({
  specs: Array
})
</script>

<template>
  <div class="specs">
    <ul>
      <li
        v-for="spec in specs"
        :key="spec"
      >
        {{ spec }}
      </li>
    </ul>
  </div>
</template>