// src/app/products.ts

interface PackageType {
  id: number;
  name: string;
}

interface Category {
  categoryId: number;
  name: string;
}

export interface Product {
  productId: number;
  productName: string;
  category: Category;
  packageType: PackageType;
  unitPrice: number;
}
