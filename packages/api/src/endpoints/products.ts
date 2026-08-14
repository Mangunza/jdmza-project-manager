import { apiClient } from "../clients";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export async function getProducts() {
  const { data } = await apiClient.get<Product[]>("/products");
  return data;
}

export async function getProduct(id: number) {
  const { data } = await apiClient.get<Product>(`/products/${id}`);
  return data;
}