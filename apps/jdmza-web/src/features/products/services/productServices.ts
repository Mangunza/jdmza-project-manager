import { getAPI } from "@jm/api";
import { PRODUCT_URL } from "@jm/api";

interface Product {
  id: number;
  name: string;
  price: number;
  [key: string]: unknown;
}

interface ProductsResponse {
  products: Product[];
}

export async function productListData(): Promise<Product[]> {
  const result = await getAPI<ProductsResponse>(PRODUCT_URL);

  return result.products;
}