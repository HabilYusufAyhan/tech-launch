export type Product = {
  products: {
    id: number;
    title: string;
    price: number;
    stock: number;
    discountPercentage: number;
    rating: number;
    brand: string;
    description: string;
    category: string;
    images: string[];
    thumbnail: string;
    tags: string[];
    warrantyInformation: string;
    shippingInformation: string;
    reviews: {
      rating: number;
      comment: string;
      date: string;
      reviewerName: string;
      reviewerEmail: string;
    }[];
    returnPolicy: string;
  }[];
  total: number;
  skip: number;
  limit: number;
};
