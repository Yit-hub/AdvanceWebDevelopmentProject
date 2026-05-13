export interface Brand {
  id: number;
  name: string;
  countryOfOrigin: string;
  websiteUrl?: string;
  createdAt: string;
}

export interface RoutineStep {
  id: number;
  name: string;
  orderIndex: number;
}

export interface SkinType {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  barcode?: string;
  name: string;
  description: string;
  imageUrl?: string;
  ingredients: string;
  howToUse: string;
  createdAt: string;
  updatedAt: string;
  brandId: number;
  brand: Brand;
  routineSteps: { routineStep: RoutineStep }[];
  skinTypes: { skinType: SkinType }[];
}

export interface BrandWithProducts extends Brand {
  products: Product[];
}

export interface ProductFilters {
  brandId?: number;
  routineStepId?: number;
  skinTypeId?: number;
  search?: string;
  sort?: "name_asc" | "name_desc";
}
