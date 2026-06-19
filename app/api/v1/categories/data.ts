export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export const categoriesDB: Category[] = [
  {
    id: "cat-uuid-001",
    name: "Electrónicos",
    slug: "electronicos",
    description: "Gadgets y accesorios tecnológicos",
    imageUrl: "https://cdn.mitienda.com/cat/electronicos.jpg",
    isActive: true,
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-03-20T08:00:00Z"
  },
  {
    id: "cat-uuid-002",
    name: "Ropa Deportiva",
    slug: "ropa-deportiva",
    description: "Indumentaria para actividades físicas",
    imageUrl: null,
    isActive: true,
    createdAt: "2026-05-27T12:00:00Z",
    updatedAt: "2026-05-27T12:00:00Z"
  }
];
