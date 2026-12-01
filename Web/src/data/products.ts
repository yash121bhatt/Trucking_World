export type Product = {
  slug: string;
  name: string;
  price: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  { slug: "wtfc-hoodie", name: "WTFC Hoodie", price: 49.99, image: "/images/hero-f-vests.jpg", description: "Official WTFC branded hoodie." },
  { slug: "wtfc-cap", name: "WTFC Cap", price: 24.99, image: "/images/hero-b-members.jpg", description: "Adjustable WTFC cap." },
  { slug: "wtfc-mug", name: "WTFC Mug", price: 14.99, image: "/images/group.jpg", description: "Ceramic mug with WTFC logo." },
  { slug: "safety-vest", name: "Safety Vest (Women's)", price: 39.99, image: "/images/partner-ppe.png", description: "High-visibility safety vest designed for women." },
];
