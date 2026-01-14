<template>
  <div class="mb-6 pb-6 border-b border-gray-200">
    <h3 class="font-bold text-gray-900 mb-3">Kategori</h3>
    <div class="space-y-2">
      <label
        v-for="category in categories"
        :key="category.slug"
        class="flex items-center cursor-pointer hover:bg-orange-50 p-2 rounded transition"
      >
        <input
          type="radio"
          name="category"
          :value="category.slug"
          v-model="model"
          class="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
        />
        <span class="ml-2 text-gray-700">{{ category.name }}</span>
      </label>
    </div>
  </div>
</template>

<script>
export default {
  name: "CategoryFilter",
  props: {
    categories: { type: Array, default: () => [] },
    modelValue: { type: String, default: "" }, // v-model için standart isim
  },
  computed: {
    model: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
};
</script>
