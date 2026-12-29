import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct, addToCart } from "../api/client.js";
import { getSessionId } from "../utils/session.js";
import { showToast } from "../utils/toast.js";
import { flyToCart } from "../utils/flyToCart.js";
import ReviewsSection from "../components/ReviewsSection.jsx";
import QuestionsSection from "../components/QuestionsSection.jsx";
import RatingBadge from "../components/RatingBadge.jsx";
import { notifyCartChanged, nextCartSeq } from "../utils/cartEvents.js";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(setProduct).catch(() => setProduct(null));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const handleAdd = async (e) => {
    const seq = nextCartSeq();
    const wrapper = e.currentTarget.closest(".product-detail");
    const flySource = wrapper?.querySelector("img") || e.currentTarget;
    const cart = await addToCart(getSessionId(), product.id, 1);
    showToast("Product added to cart!");
    flyToCart(flySource);
    notifyCartChanged(cart, seq);
  };

  return (
    <div data-testid="product-detail-page">
      <p><Link to="/">&larr; Back to products</Link></p>
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="info">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <RatingBadge averageRating={product.averageRating} reviewCount={product.reviewCount} testId="pdp-rating" />
          <p className="price">${product.price}</p>
          <button data-testid="pdp-add-to-cart" onClick={handleAdd}>Add to cart</button>
        </div>
      </div>
      <ReviewsSection
        productId={product.id}
        onSummaryChange={(summary) => setProduct((p) => ({ ...p, ...summary }))}
      />
      <QuestionsSection key={product.id} productId={product.id} />
    </div>
  );
}
