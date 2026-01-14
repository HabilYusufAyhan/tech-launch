<template>
  <div
    class="bg-white rounded-xl shadow-lg p-6 border-2 no-spinner rounded-r-none border-orange-200 overflow-y-scroll h-[85vh] scrollbar-thin scrollbar-track-white scrollbar-thumb-orange-500 hover:scrollbar-thumb-orange-600 scrollbar-thumb-rounded-full scrollbar-track-rounded-full"
  >
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Filtreler</h2>
      <button
        v-if="hasActiveFilters"
        @click="clearAllFilters"
        class="text-sm text-orange-500 hover:text-orange-600 font-semibold"
      >
        Tümünü Temizle
      </button>
    </div>

    <!-- Radio uyumlu v-model -->
    <CategoryFilter :categories="categories" v-model="selectedCategory" />

    <button
      @click="applyFilters"
      class="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg mt-4"
    >
      Filtreleri Uygula
    </button>
  </div>
</template>

<script>
import CategoryFilter from "./CategoryFilter.vue";
import { $filters } from "../../store/filterStore";

export default {
  name: "ProductFilter",
  components: {
    CategoryFilter,
  },
  props: {
    categories: { type: Array, default: () => [] },
    initialFilters: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      // ARTIK TEK DEĞER
      selectedCategory: this.initialFilters.category || null,
    };
  },
  computed: {
    hasActiveFilters() {
      return !!this.selectedCategory;
    },
    currentFilters() {
      return {
        category: this.selectedCategory,
      };
    },
  },
  methods: {
    applyFilters() {
      this.emitFilters();
    },
    clearAllFilters() {
      this.selectedCategory = null;
      this.emitFilters();
    },
    emitFilters() {
      $filters.set(this.currentFilters);
    },
  },
  watch: {
    initialFilters: {
      deep: true,
      handler(newFilters) {
        this.selectedCategory = newFilters.category || null;
      },
    },
  },
};
</script>
