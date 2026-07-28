export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
}

export interface GetProductsResponse {
  products: Product[];
}

export interface ProductCardProps {
  data: Product;
}
