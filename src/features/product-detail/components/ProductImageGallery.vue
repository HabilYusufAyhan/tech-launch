<template>
  <div class="space-y-4">
    <div
      class="rounded-xl overflow-hidden border-4 border-orange-300 shadow-lg"
    >
      <img
        :src="images[selectedIndex]"
        :alt="alt"
        class="w-full h-96 object-cover"
      />
    </div>
    <div class="grid grid-cols-4 gap-3">
      <div
        v-for="(image, index) in images"
        :key="index"
        @click="$emit('select', index)"
        :class="[
          'rounded-lg overflow-hidden cursor-pointer border-3 transition-all',
          selectedIndex === index
            ? 'border-orange-500 ring-4 ring-orange-300'
            : 'border-gray-300 hover:border-orange-400',
        ]"
      >
        <img :src="image" :alt="alt" class="w-full h-20 object-cover" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductImageGallery",
  props: {
    images: {
      type: Array,
      required: true,
    },
    selectedIndex: {
      type: Number,
      default: 0,
    },
    alt: {
      type: String,
      default: "",
    },
  },
  emits: ["select"],
};
</script>
