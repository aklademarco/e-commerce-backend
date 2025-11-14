import {
    pgTable,uuid,varchar,decimal,timestamp,boolean,jsonb} from "drizzle-orm/pg-core";

const TABLE_PREFIX = "EM_";

export const products = pgTable(`${TABLE_PREFIX}products`, {
 id: uuid("id").primaryKey(),
 name: varchar("name", { length:255 }).notNull(),
 description: varchar("description").notNull(),
 price: decimal("price", {precision:10, scale:2}).notNull(),
 images: jsonb("images"),
 category: varchar("category", {length:100}).notNull(),
 sub_category: varchar("sub_category", {length:100}),
 sizes: jsonb("sizes").default([]),
 inStock: boolean("in_Stock").default(true),
 bestSeller: boolean("best_seller").default(false),
 rating: decimal("rating", {precision:2, scale:1}).default(0.0),
 createdAt: timestamp("created_At").defaultNow(),
 updatedAt: timestamp("updated_At").defaultNow()


});