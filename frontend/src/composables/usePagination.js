import { ref, computed, watch } from 'vue';

// Herbruikbare paginering over een (computed) lijst.
export function usePagination(items, perPage = 5) {
  const page = ref(1);

  const totalPages = computed(() => Math.max(1, Math.ceil(items.value.length / perPage)));

  const pageItems = computed(() => {
    const start = (page.value - 1) * perPage;
    return items.value.slice(start, start + perPage);
  });

  // Filter gewijzigd => terug naar pagina 1, anders kan je op een lege pagina belanden
  watch(items, () => {
    page.value = 1;
  });

  return { page, totalPages, pageItems };
}
