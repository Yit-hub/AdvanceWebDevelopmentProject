import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Routine steps
  const routineStepData = [
    { name: "Oil-based cleanser", orderIndex: 1 },
    { name: "Water-based cleanser", orderIndex: 2 },
    { name: "Toner", orderIndex: 3 },
    { name: "Essence", orderIndex: 4 },
    { name: "Serum", orderIndex: 5 },
    { name: "Mask", orderIndex: 6 },
    { name: "Eye cream", orderIndex: 7 },
    { name: "Moisturiser", orderIndex: 8 },
    { name: "Sun protection", orderIndex: 9 },
  ];

  for (const step of routineStepData) {
    await prisma.routineStep.upsert({
      where: { name: step.name },
      update: {},
      create: step,
    });
  }

  // Skin types
  const skinTypeNames = ["Oily", "Dry", "Combination", "Sensitive", "Normal"];
  for (const name of skinTypeNames) {
    await prisma.skinType.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Admin
  const passwordHash = await bcrypt.hash("admin123", 12);
  await prisma.admin.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", passwordHash },
  });

  // Brands
  const cosrx = await prisma.brand.upsert({
    where: { name: "COSRX" },
    update: {},
    create: {
      name: "COSRX",
      countryOfOrigin: "South Korea",
      websiteUrl: "https://www.cosrx.com",
    },
  });

  const cerave = await prisma.brand.upsert({
    where: { name: "CeraVe" },
    update: {},
    create: {
      name: "CeraVe",
      countryOfOrigin: "United States",
      websiteUrl: "https://www.cerave.com",
    },
  });

  const paulaChoice = await prisma.brand.upsert({
    where: { name: "Paula's Choice" },
    update: {},
    create: {
      name: "Paula's Choice",
      countryOfOrigin: "United States",
      websiteUrl: "https://www.paulaschoice.com",
    },
  });

  const skinceuticals = await prisma.brand.upsert({
    where: { name: "SkinCeuticals" },
    update: {},
    create: {
      name: "SkinCeuticals",
      countryOfOrigin: "United States",
      websiteUrl: "https://www.skinceuticals.com",
    },
  });

  // Fetch step and skin type IDs
  const steps = await prisma.routineStep.findMany();
  const skinTypes = await prisma.skinType.findMany();

  const stepByName = Object.fromEntries(steps.map((s) => [s.name, s.id]));
  const skinByName = Object.fromEntries(skinTypes.map((s) => [s.name, s.id]));

  // Products
  const products = [
    {
      barcode: "8809587353007",
      name: "Advanced Snail 96 Mucin Power Essence",
      description:
        "A lightweight essence containing 96% snail secretion filtrate that helps repair and hydrate the skin while fading blemish marks.",
      imageUrl:
        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400",
      ingredients:
        "Snail Secretion Filtrate (96%), Betaine, 1,2-Hexanediol, Hyaluronic Acid, Allantoin, Panthenol",
      howToUse:
        "After cleansing and toning, apply a small amount and gently pat into skin until absorbed. Use morning and evening.",
      brandId: cosrx.id,
      routineSteps: [stepByName["Essence"]],
      skinTypes: [
        skinByName["Dry"],
        skinByName["Combination"],
        skinByName["Normal"],
      ],
    },
    {
      barcode: "8809587358002",
      name: "AHA/BHA Clarifying Treatment Toner",
      description:
        "A gentle exfoliating toner with AHA and BHA to remove dead skin cells, unclog pores, and brighten skin tone.",
      imageUrl:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400",
      ingredients:
        "Water, Glycolic Acid, Salicylic Acid, Niacinamide, Witch Hazel Extract, Centella Asiatica Extract",
      howToUse:
        "Apply to clean skin using a cotton pad. Avoid the eye area. Use 2-3 times per week, followed by moisturiser and SPF.",
      brandId: cosrx.id,
      routineSteps: [stepByName["Toner"]],
      skinTypes: [skinByName["Oily"], skinByName["Combination"]],
    },
    {
      barcode: "3606000534025",
      name: "Moisturising Cream with Ceramides",
      description:
        "A rich, fragrance-free moisturiser developed with dermatologists. Contains ceramides and hyaluronic acid to restore and maintain the skin's natural barrier.",
      imageUrl:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
      ingredients:
        "Water, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Niacinamide, Carbomer",
      howToUse:
        "Apply liberally to face and body as needed. Suitable for daily use morning and evening.",
      brandId: cerave.id,
      routineSteps: [stepByName["Moisturiser"]],
      skinTypes: [
        skinByName["Dry"],
        skinByName["Sensitive"],
        skinByName["Normal"],
      ],
    },
    {
      barcode: "3606000534032",
      name: "Hydrating Cleanser",
      description:
        "A gentle, non-foaming cleanser that hydrates while effectively removing dirt, excess oil, and makeup without disrupting the skin barrier.",
      imageUrl:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400",
      ingredients:
        "Water, Glycerin, Ceramide NP, Ceramide AP, Hyaluronic Acid, Sodium Lauroyl Sarcosinate, Behentrimonium Methosulfate",
      howToUse:
        "Wet face and apply a small amount. Massage gently and rinse thoroughly. Use morning and evening.",
      brandId: cerave.id,
      routineSteps: [stepByName["Water-based cleanser"]],
      skinTypes: [
        skinByName["Dry"],
        skinByName["Sensitive"],
        skinByName["Normal"],
      ],
    },
    {
      barcode: "7291485888019",
      name: "2% BHA Liquid Exfoliant",
      description:
        "An iconic leave-on exfoliant with 2% salicylic acid that visibly reduces enlarged pores, blackheads, blemishes, and wrinkles with regular use.",
      imageUrl:
        "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400",
      ingredients:
        "Water, Methylpropanediol, Butylene Glycol, Salicylic Acid (2%), Camellia Oleifera Leaf Extract, Sodium Hydroxide",
      howToUse:
        "Apply to clean skin with a cotton pad or fingertips. Do not rinse. Start with once daily, then increase to twice daily as tolerated.",
      brandId: paulaChoice.id,
      routineSteps: [stepByName["Toner"]],
      skinTypes: [
        skinByName["Oily"],
        skinByName["Combination"],
        skinByName["Normal"],
      ],
    },
    {
      barcode: "3337872413125",
      name: "C E Ferulic Serum",
      description:
        "A vitamin C serum combining 15% pure vitamin C, 1% vitamin E, and 0.5% ferulic acid to provide advanced environmental protection and antiageing benefits.",
      imageUrl:
        "https://images.unsplash.com/photo-1631390155695-05cd4f25cc60?w=400",
      ingredients:
        "Water, Ethoxydiglycol, Ascorbic Acid (15%), Glycerin, Propylene Glycol, Laureth-23, Alpha Tocopherol (1%), Ferulic Acid (0.5%)",
      howToUse:
        "Apply 4-5 drops to clean, dry face and neck in the morning before moisturiser and SPF. Allow to absorb fully.",
      brandId: skinceuticals.id,
      routineSteps: [stepByName["Serum"]],
      skinTypes: [
        skinByName["Normal"],
        skinByName["Dry"],
        skinByName["Combination"],
      ],
    },
  ];

  for (const product of products) {
    const { routineSteps, skinTypes: productSkinTypes, ...data } = product;

    const existing = await prisma.product.findFirst({
      where: { name: data.name },
    });
    if (existing) continue;

    await prisma.product.create({
      data: {
        ...data,
        routineSteps: {
          create: routineSteps.map((id) => ({ routineStepId: id })),
        },
        skinTypes: {
          create: productSkinTypes.map((id) => ({ skinTypeId: id })),
        },
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
