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

    <!-- Kategori Filtresi -->
    <div class="mb-6 pb-6 border-b border-gray-200">
      <h3 class="font-bold text-gray-900 mb-3">Kategori</h3>
      <div class="space-y-2">
        <label
          v-for="category in categories"
          :key="category"
          class="flex items-center cursor-pointer hover:bg-orange-50 p-2 rounded transition"
        >
          <input
            type="checkbox"
            :value="category"
            v-model="selectedCategories"
            @change="handleFilterChange"
            class="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
          />
          <span class="ml-2 text-gray-700">{{ category }}</span>
        </label>
      </div>
    </div>

    <!-- Fiyat Aralığı -->
    <div class="mb-6 pb-6 border-b border-gray-200">
      <h3 class="font-bold text-gray-900 mb-3">Fiyat Aralığı</h3>
      <div class="space-y-4">
        <div>
          <label class="text-sm text-gray-600"
            >Min Fiyat: ${{ priceRange.min }}</label
          >
          <input
            type="range"
            v-model.number="priceRange.min"
            :min="0"
            :max="priceRange.max"
            @input="handleFilterChange"
            class="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>
        <div>
          <label class="text-sm text-gray-600"
            >Max Fiyat: ${{ priceRange.max }}</label
          >
          <input
            type="range"
            v-model.number="priceRange.max"
            :min="priceRange.min"
            :max="10000"
            @input="handleFilterChange"
            class="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>
      </div>
    </div>

    <!-- Marka Filtresi -->
    <div class="mb-6 pb-6 border-b border-gray-200">
      <h3 class="font-bold text-gray-900 mb-3">Marka</h3>
      <div
        class="space-y-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-track-white scrollbar-thumb-orange-500 hover:scrollbar-thumb-orange-600 scrollbar-thumb-rounded-full scrollbar-track-rounded-full"
      >
        <label
          v-for="brand in brands"
          :key="brand"
          class="flex items-center cursor-pointer hover:bg-orange-50 p-2 rounded transition"
        >
          <input
            type="checkbox"
            :value="brand"
            v-model="selectedBrands"
            @change="handleFilterChange"
            class="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
          />
          <span class="ml-2 text-gray-700">{{ brand }}</span>
        </label>
      </div>
    </div>

    <!-- Rating Filtresi -->
    <div class="mb-6 pb-6 border-b border-gray-200">
      <h3 class="font-bold text-gray-900 mb-3">Değerlendirme</h3>
      <div class="space-y-2">
        <label
          v-for="rating in [5, 4, 3, 2, 1]"
          :key="rating"
          class="flex items-center cursor-pointer hover:bg-orange-50 p-2 rounded transition"
        >
          <input
            type="radio"
            :value="rating"
            v-model="minRating"
            @change="handleFilterChange"
            class="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
          />
          <span class="ml-2 flex items-center">
            <span v-for="i in rating" :key="i" class="text-yellow-500">★</span>
            <span
              v-for="i in 5 - rating"
              :key="'empty-' + i"
              class="text-gray-300"
              >★</span
            >
            <span class="ml-1 text-gray-600">ve üzeri</span>
          </span>
        </label>
      </div>
    </div>

    <!-- Stok Durumu -->
    <div class="mb-6">
      <h3 class="font-bold text-gray-900 mb-3">Stok Durumu</h3>
      <label
        class="flex items-center cursor-pointer hover:bg-orange-50 p-2 rounded transition"
      >
        <input
          type="checkbox"
          v-model="inStock"
          @change="handleFilterChange"
          class="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
        />
        <span class="ml-2 text-gray-700">Sadece Stokta Olanlar</span>
      </label>
    </div>

    <!-- Uygula Butonu -->
    <button
      @click="applyFilters"
      class="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg"
    >
      Filtreleri Uygula
    </button>
  </div>
</template>

<script>
import { $filters } from "../store/filterStore";
export default {
  name: "ProductFilter",
  props: {
    categories: {
      type: Array,
      default: () => [],
    },
    brands: {
      type: Array,
      default: () => [],
    },
    initialFilters: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      selectedCategories: this.initialFilters.categories || [],
      selectedBrands: this.initialFilters.brands || [],
      priceRange: {
        min: this.initialFilters.priceMin || 0,
        max: this.initialFilters.priceMax || 10000,
      },
      minRating: this.initialFilters.rating || null,
      inStock: this.initialFilters.inStock || false,
    };
  },
  computed: {
    hasActiveFilters() {
      return (
        this.selectedCategories.length > 0 ||
        this.selectedBrands.length > 0 ||
        this.priceRange.min > 0 ||
        this.priceRange.max < 10000 ||
        this.minRating !== null ||
        this.inStock
      );
    },
    currentFilters() {
      return {
        categories: this.selectedCategories,
        brands: this.selectedBrands,
        priceMin: this.priceRange.min,
        priceMax: this.priceRange.max,
        rating: this.minRating,
        inStock: this.inStock,
      };
    },
  },
  methods: {
    handleFilterChange() {},
    applyFilters() {
      this.emitFilters();
    },
    clearAllFilters() {
      this.selectedCategories = [];
      this.selectedBrands = [];
      this.priceRange = { min: 0, max: 10000 };
      this.minRating = null;
      this.inStock = false;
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
        this.selectedCategories = newFilters.categories || [];
        this.selectedBrands = newFilters.brands || [];
        this.priceRange = {
          min: newFilters.priceMin || 0,
          max: newFilters.priceMax || 10000,
        };
        this.minRating = newFilters.rating || null;
        this.inStock = newFilters.inStock || false;
      },
    },
  },
};
</script>
