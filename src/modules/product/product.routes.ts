import { Router } from "express";
import { ProductController } from "./product.controller";
import { asyncHandler } from "../../shared/middlewares/asyncHandler";

const router = Router();
const productController = new ProductController();

router.post("/", asyncHandler(productController.create));
router.get("/", asyncHandler(productController.findAll));
router.get("/:id", asyncHandler(productController.findById));
router.put("/:id", asyncHandler(productController.update));
router.delete("/:id", asyncHandler(productController.delete));

export default router;