import type { Color, Product } from "@/hooks/use-products";

export type ProductCardVariant = {
  key: string;
  image: string;
  color?: Color;
};

export const getProductCardVariants = (product: Product): ProductCardVariant[] => {
  if (product.variants?.length) {
    const cards = new Map<string, ProductCardVariant>();
    product.variants.forEach((variant) => {
      const color = variant.color ?? undefined;
      const colorKey = color ? String(color.id || color.name).trim() : "uncolored";
      if (cards.has(colorKey)) return;
      const image = product.imageMeta?.find((item) =>
        color && String(item.color?.id) === String(color.id),
      );
      cards.set(colorKey, {
        key: `${product.slug}-${colorKey}`,
        image: image?.url ?? variant.image ?? product.image,
        color,
      });
    });
    return Array.from(cards.values());
  }
  const cards = new Map<string, ProductCardVariant>();
  product.imageMeta?.forEach((image) => {
    if (!image.color) return;
    const colorKey = String(image.color.id || image.color.name).trim();
    if (!colorKey || cards.has(colorKey)) return;
    cards.set(colorKey, {
      key: `${product.slug}-${colorKey}`,
      image: image.url,
      color: image.color,
    });
  });

  return cards.size ? Array.from(cards.values()) : [{ key: product.slug, image: product.image }];
};
