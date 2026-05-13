import client from "./client";
import type { Brand, BrandWithProducts } from "../types";

export async function getBrands(): Promise<Brand[]> {
  const { data } = await client.get<Brand[]>("/api/brands");
  return data;
}

export async function getBrand(id: number): Promise<BrandWithProducts> {
  const { data } = await client.get<BrandWithProducts>(`/api/brands/${id}`);
  return data;
}

export async function createBrand(payload: {
  name: string;
  countryOfOrigin: string;
  websiteUrl?: string;
}): Promise<Brand> {
  const { data } = await client.post<Brand>("/api/brands", payload);
  return data;
}

export async function updateBrand(
  id: number,
  payload: Partial<{ name: string; countryOfOrigin: string; websiteUrl?: string }>
): Promise<Brand> {
  const { data } = await client.put<Brand>(`/api/brands/${id}`, payload);
  return data;
}

export async function deleteBrand(id: number): Promise<void> {
  await client.delete(`/api/brands/${id}`);
}
