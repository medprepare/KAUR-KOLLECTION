import { db } from "../db";
import { users, products, orders, categories, type User, type InsertUser, type Product, type InsertProduct, type Order, type InsertOrder, type Category, type InsertCategory } from "@shared/schema";
import { eq, desc, isNull, asc, count } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  getAllCategories(): Promise<Category[]>;
  getParentCategories(): Promise<Category[]>;
  getSubcategories(parentId: number): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: number, updates: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: number): Promise<void>;
  getCategoryCount(): Promise<number>;
  seedDefaultCategories(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products).orderBy(desc(products.createdAt));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.category, category));
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.isFeatured, true));
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await db.update(products).set(updates).where(eq(products.id, id)).returning();
    return updated;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async getAllOrders(): Promise<Order[]> {
    return await db.select().from(orders).orderBy(desc(orders.createdAt));
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const [updated] = await db.update(orders).set({ status }).where(eq(orders.id, id)).returning();
    return updated;
  }

  async getAllCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(asc(categories.sortOrder), asc(categories.name));
  }

  async getParentCategories(): Promise<Category[]> {
    return await db.select().from(categories).where(isNull(categories.parentId)).orderBy(asc(categories.sortOrder), asc(categories.name));
  }

  async getSubcategories(parentId: number): Promise<Category[]> {
    return await db.select().from(categories).where(eq(categories.parentId, parentId)).orderBy(asc(categories.sortOrder), asc(categories.name));
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async updateCategory(id: number, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const [updated] = await db.update(categories).set(updates).where(eq(categories.id, id)).returning();
    return updated;
  }

  async deleteCategory(id: number): Promise<void> {
    await db.delete(categories).where(eq(categories.parentId, id));
    await db.delete(categories).where(eq(categories.id, id));
  }

  async getCategoryCount(): Promise<number> {
    const result = await db.select({ count: count() }).from(categories);
    return result[0]?.count || 0;
  }

  async seedDefaultCategories(): Promise<void> {
    const allParents = await db.select().from(categories).where(isNull(categories.parentId));
    const clothing = allParents.find(c => c.slug === "clothing");
    const footwear = allParents.find(c => c.slug === "footwear");

    if (clothing && footwear) {
      const subcatCount = await db.select({ count: count() }).from(categories).where(eq(categories.parentId, clothing.id));
      if (subcatCount[0]?.count > 0) {
        console.log('Categories already seeded');
        return;
      }
    }

    console.log('Seeding default categories...');

    if (!clothing) {
      await db.insert(categories).values([
        { name: "Clothing", slug: "clothing", parentId: null, sortOrder: 1 },
        { name: "Footwear", slug: "footwear", parentId: null, sortOrder: 2 },
        { name: "Turbans", slug: "turbans", parentId: null, sortOrder: 3 },
        { name: "Accessories", slug: "accessories", parentId: null, sortOrder: 4 },
        { name: "Homeware", slug: "homeware", parentId: null, sortOrder: 5 },
      ]);
    }

    const parents = await db.select().from(categories).where(isNull(categories.parentId));
    const clothingCat = parents.find(c => c.slug === "clothing");
    const footwearCat = parents.find(c => c.slug === "footwear");

    if (!clothingCat || !footwearCat) {
      throw new Error('Failed to create parent categories - cannot seed subcategories');
    }

    const existingSubs = await db.select().from(categories).where(eq(categories.parentId, clothingCat.id));
    if (existingSubs.length === 0) {
      await db.insert(categories).values([
        { name: "Suits", slug: "suits", parentId: clothingCat.id, sortOrder: 1 },
        { name: "Sarees", slug: "sarees", parentId: clothingCat.id, sortOrder: 2 },
        { name: "Mens Kurta", slug: "mens-kurta", parentId: clothingCat.id, sortOrder: 3 },
        { name: "Dupattas", slug: "dupattas", parentId: clothingCat.id, sortOrder: 4 },
        { name: "Womens Jhutti", slug: "womens-jhutti", parentId: footwearCat.id, sortOrder: 1 },
        { name: "Mens Jhutti", slug: "mens-jhutti", parentId: footwearCat.id, sortOrder: 2 }
      ]);
    }

    console.log('Default categories seeded successfully');
  }
}

export const storage = new DatabaseStorage();
