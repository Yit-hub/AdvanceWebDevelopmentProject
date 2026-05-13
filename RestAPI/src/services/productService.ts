import prisma from "../lib/prisma";
import type { CreateProductInput, UpdateProductInput } from "../validators/productValidator";

const productInclude = {
  brand: true,
  routineSteps: { include: { routineStep: true } },
  skinTypes: { include: { skinType: true } },
};

export async function getAllProducts(params: {
  brandId?: number;
  routineStepId?: number;
  skinTypeId?: number;
  search?: string;
  sort?: string;
}) {
  const { brandId, routineStepId, skinTypeId, search, sort } = params;

  return prisma.product.findMany({
    where: {
      ...(brandId && { brandId }),
      ...(routineStepId && {
        routineSteps: { some: { routineStepId } },
      }),
      ...(skinTypeId && {
        skinTypes: { some: { skinTypeId } },
      }),
      ...(search && {
        name: { contains: search, mode: "insensitive" },
      }),
    },
    orderBy: sort === "name_desc" ? { name: "desc" } : { name: "asc" },
    include: productInclude,
  });
}

export async function getProductById(id: number) {
  return prisma.product.findUnique({ where: { id }, include: productInclude });
}

export async function getProductByBarcode(barcode: string) {
  return prisma.product.findUnique({ where: { barcode }, include: productInclude });
}

export async function createProduct(data: CreateProductInput) {
  const { routineStepIds, skinTypeIds, ...rest } = data;
  return prisma.product.create({
    data: {
      ...rest,
      ...(routineStepIds && {
        routineSteps: {
          create: routineStepIds.map((id) => ({ routineStepId: id })),
        },
      }),
      ...(skinTypeIds && {
        skinTypes: {
          create: skinTypeIds.map((id) => ({ skinTypeId: id })),
        },
      }),
    },
    include: productInclude,
  });
}

export async function updateProduct(id: number, data: UpdateProductInput) {
  const { routineStepIds, skinTypeIds, ...rest } = data;

  return prisma.$transaction(async (tx) => {
    if (routineStepIds !== undefined) {
      await tx.productRoutineStep.deleteMany({ where: { productId: id } });
    }
    if (skinTypeIds !== undefined) {
      await tx.productSkinType.deleteMany({ where: { productId: id } });
    }

    return tx.product.update({
      where: { id },
      data: {
        ...rest,
        ...(routineStepIds && {
          routineSteps: {
            create: routineStepIds.map((rsId) => ({ routineStepId: rsId })),
          },
        }),
        ...(skinTypeIds && {
          skinTypes: {
            create: skinTypeIds.map((stId) => ({ skinTypeId: stId })),
          },
        }),
      },
      include: productInclude,
    });
  });
}

export async function deleteProduct(id: number) {
  return prisma.product.delete({ where: { id } });
}
