import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  ingredients: z.string().min(1),
  howToUse: z.string().min(1),
  brandId: z.number().int().positive(),
  barcode: z.string().optional(),
  imageUrl: z.string().url().optional(),
  routineStepIds: z.array(z.number().int().positive()).optional(),
  skinTypeIds: z.array(z.number().int().positive()).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
