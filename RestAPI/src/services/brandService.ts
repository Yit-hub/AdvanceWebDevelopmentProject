import prisma from "../lib/prisma";
import type { CreateBrandInput, UpdateBrandInput } from "../validators/brandValidator";

export async function getAllBrands() {
  return prisma.brand.findMany({ orderBy: { name: "asc" } });
}

export async function getBrandById(id: number) {
  return prisma.brand.findUnique({
    where: { id },
    include: {
      products: {
        include: {
          routineSteps: { include: { routineStep: true } },
          skinTypes: { include: { skinType: true } },
        },
      },
    },
  });
}

export async function createBrand(data: CreateBrandInput) {
  return prisma.brand.create({ data });
}

export async function updateBrand(id: number, data: UpdateBrandInput) {
  return prisma.brand.update({ where: { id }, data });
}

export async function deleteBrand(id: number) {
  return prisma.brand.delete({ where: { id } });
}
