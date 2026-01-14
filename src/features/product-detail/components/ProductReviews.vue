<template>
  <div class="bg-white rounded-xl shadow-lg p-6 border-2 border-orange-200">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-gray-900">
        Müşteri Yorumları
        <span class="text-gray-500 text-lg ml-2">({{ reviews.length }})</span>
      </h2>
      <button
        @click="$emit('add-review')"
        class="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition"
      >
        Yorum Yaz
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-8">
      <div
        class="animate-spin rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent mx-auto mb-3"
      ></div>
      <p class="text-gray-600">Yorumlar yükleniyor...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="reviews.length === 0" class="text-center py-12">
      <p class="text-gray-500 text-lg mb-4">Henüz yorum yapılmamış</p>
      <p class="text-gray-400">İlk yorumu siz yapın!</p>
    </div>

    <!-- Reviews List -->
    <div v-else class="space-y-4">
      <div
        v-for="review in reviews"
        :key="review.id"
        class="border-b border-gray-200 pb-4 last:border-b-0"
      >
        <div class="flex items-start justify-between mb-2">
          <div>
            <h4 class="font-bold text-gray-900">{{ review.reviewerName }}</h4>
            <p class="text-sm text-gray-500">{{ formatDate(review.date) }}</p>
          </div>
          <div class="flex items-center gap-1">
            <span v-for="i in 5" :key="i" class="text-yellow-500">
              {{ i <= review.rating ? "★" : "☆" }}
            </span>
            <span class="ml-1 text-gray-600 font-semibold">{{
              review.rating
            }}</span>
          </div>
        </div>
        <p class="text-gray-700 leading-relaxed">{{ review.comment }}</p>

        <!-- Helpful buttons -->
        <div class="flex items-center gap-4 mt-3">
          <button
            @click="$emit('helpful', review.id)"
            class="text-sm text-gray-600 hover:text-orange-500 transition flex items-center gap-1"
          >
            <span>👍</span>
            <span>Faydalı ({{ review.helpful || 0 }})</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProductReviews",
  props: {
    reviews: {
      type: Array,
      default: () => [],
    },
  },
  emits: ["add-review", "helpful"],
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);

      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return "Bugün";
      if (diffDays === 1) return "Dün";
      if (diffDays < 7) return `${diffDays} gün önce`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} hafta önce`;
      if (diffDays < 365) return `${Math.floor(diffDays / 30)} ay önce`;

      return date.toLocaleDateString("tr-TR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
  },
};
</script>
