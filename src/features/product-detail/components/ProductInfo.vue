<template>
  <div>
    <div class="flex items-center gap-2 mb-2">
      <span
        class="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold"
      >
        %{{ discountPercentage }} İndirim
      </span>
      <span
        class="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold"
        >{{ category }}</span
      >
    </div>

    <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ title }}</h1>

    <div class="flex items-center gap-2 mb-4">
      <div class="flex items-center">
        <span v-for="i in 5" :key="i" class="text-yellow-500">
          {{ i <= Math.floor(rating) ? "★" : "☆" }}
        </span>
      </div>
      <span class="text-gray-600">({{ rating }})</span>
    </div>

    <p class="text-gray-700 mb-6 leading-relaxed">{{ description }}</p>

    <div class="bg-orange-50 p-4 rounded-lg mb-6 border-2 border-orange-200">
      <h3 class="font-bold text-gray-900 mb-3">Özellikler:</h3>
      <ul class="space-y-2">
        <li
          v-for="(feature, index) in features"
          :key="index"
          class="flex items-center gap-2 text-gray-700"
        >
          <span class="text-orange-500">✓</span>
          {{ feature }}
        </li>
      </ul>
    </div>

    <div class="flex items-center gap-4 mb-6 pb-6 border-b-2 border-gray-200">
      <div>
        <span class="text-gray-500 text-sm">Marka:</span>

        <span v-if="brand" class="font-bold text-gray-900 ml-2">
          {{ brand }}
        </span>

        <span v-else class="font-bold text-gray-900 ml-2"> Bilinmiyor </span>
      </div>
      <div>
        <span class="text-gray-500 text-sm">Stok:</span>
        <span
          :class="[
            'font-bold ml-2',
            stock > 20 ? 'text-green-600' : 'text-orange-600',
          ]"
        >
          {{ stock }} adet
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductInfo",
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
    discountPercentage: {
      type: Number,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
    },
    features: {
      type: Array,
      default: () => [],
    },
  },
};
</script>
