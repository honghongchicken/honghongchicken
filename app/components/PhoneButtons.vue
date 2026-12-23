<script setup lang="ts">
import { store } from '~/data/store'
</script>

<template>
  <div class="actions">
    <a v-for="(p, i) in store.phones" :key="p.tel" class="btn" :class="{ ghost: i }" :href="`tel:${p.tel}`">訂位 {{ p.label }}</a>
    <a v-if="store.line" class="btn ghost" :href="store.line" rel="noopener">LINE 聯絡</a>
  </div>
</template>
