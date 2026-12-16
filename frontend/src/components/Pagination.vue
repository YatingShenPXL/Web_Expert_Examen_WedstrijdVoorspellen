<script setup>
defineProps({ totalPages: { type: Number, required: true } });
// defineModel: parent gebruikt v-model="page", dit component mag page aanpassen
const page = defineModel({ type: Number, required: true });
</script>

<template>
  <div v-if="totalPages > 1" class="pagination">
    <button class="btn-ghost" :disabled="page === 1" @click="page--">‹ Vorige</button>
    <span>Pagina {{ page }} / {{ totalPages }}</span>
    <button class="btn-ghost" :disabled="page === totalPages" @click="page++">Volgende ›</button>
  </div>
</template>
