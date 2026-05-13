import client from "./client";
import type { Product, ProductFilters } from "../types";

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const params: Record<string, string> = {};
  if (filters.brandId) params.brandId = String(filters.brandId);
  if (filters.routineStepId) params.routineStepId = String(filters.routineStepId);
  if (filters.skinTypeId) params.skinTypeId = String(filters.skinTypeId);
  if (filters.search) params.search = filters.search;
  if (filters.sort) params.sort = filters.sort;

  const { data } = await client.get<Product[]>("/api/products", { params });
  return data;
}

export async function getProduct(id: number): Promise<Product> {
  const { data } = await client.get<Product>(`/api/products/${id}`);
  return data;
}

export async function getProductByBarcode(barcode: string): Promise<Product> {
  const { data } = await client.get<Product>(`/api/products/barcode/${barcode}`);
  return data;
}

export async function createProduct(
  payload: Omit<Product, "id" | "createdAt" | "updatedAt" | "brand" | "routineSteps" | "skinTypes"> & {
    routineStepIds?: number[];
    skinTypeIds?: number[];
  }
): Promise<Product> {
  const { data } = await client.post<Product>("/api/products", payload);
  return data;
}

export async function updateProduct(
  id: number,
  payload: Partial<
    Omit<Product, "id" | "createdAt" | "updatedAt" | "brand" | "routineSteps" | "skinTypes"> & {
      routineStepIds?: number[];
      skinTypeIds?: number[];
    }
  >
): Promise<Product> {
  const { data } = await client.put<Product>(`/api/products/${id}`, payload);
  return data;
}

export async function deleteProduct(id: number): Promise<void> {
  await client.delete(`/api/products/${id}`);
}
