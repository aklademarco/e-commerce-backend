import cloudinary from '../../../config/cloudinary.config.js';
import { db } from "../../db/index.js";
import { eq, and, like, desc } from "drizzle-orm";
import { products } from "../../db/schema.js";
import { v4 as uuidv4 } from "uuid";

const handleError = (res, error, message) => {
  console.error(error);
  res.status(500).json({
    success: false,
    message,
    error: error instanceof Error ? error.message : "Unknown error",
  });
};

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      sub_category,
      sizes,
      bestSeller,
    } = req.body;

    const image1=req.files?.image1?.[0]
    const image2=req.files?.image2?.[0]
    const image3=req.files?.image3?.[0]
    const image4 = req.files?.image4?.[0];

    const images=[image1,image2,image3,image4]
    

    if (!name?.trim() || !description?.trim() || !price || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name, description, price, and category are required",
      });
    }

    const imageFiles = Object.values(req.files || {}).flat();
    const imageUrls = await Promise.all(
      imageFiles.map((file) =>
        cloudinary.uploader
          .upload(file.path, { resource_type: "image" })
          .then((res) => res.secure_url)
      )
    );

 const [newProduct] = await db
   .insert(products)
   .values({
     id:uuidv4(),
     name: name.trim(),
     description: description.trim(),
     price: Number(price),
     category: category.trim(),
     sub_category: sub_category || null,
     sizes: Array.isArray(sizes) ? sizes : sizes ? JSON.parse(sizes) : [],
     bestSeller: bestSeller === "true" || bestSeller === true,
     images: imageUrls,
     in_Stock: true, 
     rating: 0, 
     created_At: new Date(),
     updated_At: new Date(),
   })
   .returning();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (error) {
    handleError(res, error, "Error creating product");
  }
};

export const getProducts = async (req, res) => {
  try {
    const { category, search, bestseller } = req.query;
    const conditions = [];

    if (category) conditions.push(eq(products.category, category));
    if (bestseller === "true") conditions.push(eq(products.bestSeller, true));
    if (search) conditions.push(like(products.name, `%${search}%`));

    const allProducts = await db
      .select()
      .from(products)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(products.createdAt));

    res.json({
      success: true,
      count: allProducts.length,
      data: allProducts,
    });
  } catch (error) {
    handleError(res, error, "Error fetching products");
  }
};

export const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    if (productId === null) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product ID" });
    }

    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, productId));

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, data: product });
  } catch (error) {
    handleError(res, error, "Error fetching product");
  }
};

export const updateProduct = async (req, res) => {
   const productId = req.params.id;
   if (productId === null) {
     return res
       .status(400)
       .json({ success: false, message: "Invalid product ID" });
   }
  try {
    const updates = req.body;

    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([_, v]) => v !== undefined)
    );

    if (req.files && Object.keys(req.files).length > 0) {
      const newImages = await Promise.all(
        Object.values(req.files)
          .flat()
          .map((file) =>
            cloudinary.uploader
              .upload(file.path, { resource_type: "image" })
              .then((res) => res.secure_url)
          )
      );
      cleanUpdates.images = newImages;
    }

    const [updatedProduct] = await db
      .update(products)
      .set(cleanUpdates)
      .where(eq(products.id, productId))
      .returning();

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({
      success: true,
      message: "Product updated",
      data: updatedProduct,
    });
  } catch (error) {
    handleError(res, error, "Error updating product");
  }
};

export const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const deleted = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning();

    if (deleted.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    handleError(res, error, "Error deleting product");
  }
};
