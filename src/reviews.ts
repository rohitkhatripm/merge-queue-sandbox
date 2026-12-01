export const NOTE = "reviews v1";

export interface Review {
  sku: string;
  stars: number;
  text: string;
}

export function averageStars(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  return Math.round((reviews.reduce((a, r) => a + r.stars, 0) / reviews.length) * 10) / 10;
}

export function isValidReview(r: Review): boolean {
  return Number.isInteger(r.stars) && r.stars >= 1 && r.stars <= 5 && r.text.trim().length > 0;
}
