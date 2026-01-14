<template>
  <div>
    <div class="flex items-center gap-4 mb-4">
      <span class="text-2xl line-through text-gray-400">{{ oldPrice }}$</span>
      <span class="text-4xl font-bold text-orange-500">{{ price }}$</span>
    </div>

    <div class="flex items-center gap-4 mb-4">
      <span class="text-gray-700 font-semibold">Miktar:</span>
      <div
        class="flex items-center border-2 border-orange-500 rounded-lg overflow-hidden"
      >
        <button
          @click="$emit('decrement')"
          :disabled="quantity <= 1"
          class="bg-orange-500 text-white px-4 py-2 font-bold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          -
        </button>
        <span class="px-6 py-2 font-bold text-black">{{ quantity }}</span>
        <button
          @click="$emit('increment')"
          :disabled="quantity >= maxStock"
          class="bg-orange-500 text-white px-4 py-2 font-bold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
      </div>
      <span class="text-gray-600">
        Toplam: <span class="font-bold text-gray-900">{{ totalPrice }}$</span>
      </span>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <button
        @click="$emit('add-to-cart')"
        class="text-orange-500 border-2 border-orange-500 py-3 rounded-lg font-bold hover:bg-orange-50 transition"
      >
        Sepete Ekle
      </button>
      <button
        @click="$emit('buy-now')"
        class="bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg"
      >
        Hemen Satın Al
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductPurchase",
  props: {
    price: {
      type: Number,
      required: true,
    },
    oldPrice: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    maxStock: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: String,
      required: true,
    },
  },
  emits: ["increment", "decrement", "add-to-cart", "buy-now"],
};
</script>
