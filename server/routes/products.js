import { Router } from "express";
import { getAllProducts, getProductById, getProductsByCategory } from "../data/products.js";
import { getRatingSummary } from "../data/reviews.js";
import reviewsRouter from "./reviews.js";
import questionsRouter from "./questions.js";

const router = Router();

const withRating = (product) => ({ ...product, ...getRatingSummary(product.id) });

router.get("/", (req, res) => {
  const { category } = req.query;
  const list = category ? getProductsByCategory(category) : getAllProducts();
  res.json(list.map(withRating));
});

router.use("/:id/reviews", reviewsRouter);
router.use("/:id/questions", questionsRouter);

router.get("/:id", (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(withRating(product));
});

export default router;
