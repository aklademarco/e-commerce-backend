import { Router } from "express";
import {getProducts,getProductById,createProduct,updateProduct,deleteProduct,
} from "../../controller/v1/product.controller.js";
import upload from '../../middleware/multer.js'

const router = Router();
router.get("/product", getProducts);
router.get("/product/:id", getProductById);
router.post("/product", upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]), createProduct);
router.patch(
  "/product/:id",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  updateProduct
);
router.delete("/product/:id", deleteProduct);

export default router;
