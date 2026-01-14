<template>
  <div class="min-h-screen py-12 px-4">
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-16 w-16 border-4 border-orange-500 border-t-transparent mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Ürün yükleniyor...</p>
      </div>
    </div>

    <div
      v-else-if="error"
      class="flex items-center justify-center min-h-screen"
    >
      <div class="p-8 rounded-xl shadow-lg text-center max-w-md">
        <p class="text-red-500 text-lg font-semibold mb-4">{{ error }}</p>
        <button
          @click="loadProduct"
          class="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
        >
          Tekrar Dene
        </button>
      </div>
    </div>

    <div
      v-else-if="product"
      class="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-500"
    >
      <div class="grid md:grid-cols-2 gap-8 p-8">
        <ProductImageGallery
          :images="product.images"
          :selected-index="selectedImage"
          :alt="product.title"
          @select="selectImage"
        />

        <div class="flex flex-col justify-between">
          <ProductInfo
            :title="product.title"
            :description="product.description"
            :category="product.category"
            :brand="product.brand"
            :rating="product.rating"
            :discount-percentage="product.discountPercentage"
            :stock="product.stock"
            :features="productFeatures"
          />

          <ProductPurchase
            :price="product.price"
            :old-price="oldPrice"
            :quantity="quantity"
            :max-stock="product.stock"
            :total-price="totalPrice"
            @increment="incrementQuantity"
            @decrement="decrementQuantity"
            @add-to-cart="handleAddToCart"
            @buy-now="handleBuyNow"
          />
        </div>
      </div>
      <ProductReviews
        :reviews="reviews"
        @add-review="handleAddReview"
        @helpful="handleHelpful"
      />
    </div>
  </div>
</template>

<script>
import ProductImageGallery from "./ProductImageGallery.vue";
import ProductInfo from "./ProductInfo.vue";
import ProductPurchase from "./ProductPurchase.vue";
import ProductReviews from "./ProductReviews.vue";
import fetchProductDetail from "../services/fetchProductDetail";

export default {
  name: "ProductDetail",
  components: {
    ProductImageGallery,
    ProductInfo,
    ProductReviews,
    ProductPurchase,
  },

  props: {
    id: {
      type: [Number, String],
      required: true,
    },
  },
  data() {
    return {
      product: null,
      loading: false,
      error: null,
      selectedImage: 0,
      quantity: 1,
      reviews: [],
    };
  },
  computed: {
    oldPrice() {
      if (!this.product) return "0.00";
      return (
        this.product.price /
        (1 - this.product.discountPercentage / 100)
      ).toFixed(2);
    },
    totalPrice() {
      if (!this.product) return "0.00";
      return (this.product.price * this.quantity).toFixed(2);
    },
    productFeatures() {
      if (this.product?.meta?.features) {
        return this.product.meta.features;
      }
      return [
        "High Quality Product",
        "Fast Delivery",
        "Customer Support",
        "Warranty Included",
      ];
    },
  },
  methods: {
    async loadProduct() {
      this.loading = true;
      this.error = null;
      try {
        console.log("Gelen ID:", this.id);

        if (!this.id) throw new Error("Ürün ID'si bulunamadı");

        this.product = await fetchProductDetail(this.id);
        this.reviews = this.product.reviews || [];
      } catch (err) {
        console.error("Hata Detayı:", err);
        this.error = err.message || "Ürün yüklenirken bir hata oluştu";
      } finally {
        this.loading = false;
      }
    },
    selectImage(index) {
      this.selectedImage = index;
    },
    incrementQuantity() {
      if (this.product && this.quantity < this.product.stock) {
        this.quantity++;
      }
    },
    decrementQuantity() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
    handleAddToCart() {
      console.log("Sepete eklendi:", {
        product: this.product,
        quantity: this.quantity,
      });
      alert(`${this.quantity} adet ürün sepete eklendi!`);
    },
    handleBuyNow() {
      console.log("Satın alınıyor:", {
        product: this.product,
        quantity: this.quantity,
      });
      alert(`${this.quantity} adet ürün satın alınıyor!`);
    },
    handleAddReview(review) {
      this.reviews.push(review);
    },

    handleHelpful(reviewId) {
      const review = this.reviews.find((r) => r.id === reviewId);
      if (review) {
        review.helpfulCount = (review.helpfulCount || 0) + 1;
      }
    },
  },
  mounted() {
    this.loadProduct();
  },

  watch: {
    id() {
      this.loadProduct();
    },
  },
};
</script>
