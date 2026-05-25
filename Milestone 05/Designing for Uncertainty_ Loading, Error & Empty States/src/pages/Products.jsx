import { useEffect, useState } from "react";

import {
  SkeletonCard,
  ErrorMessage,
  EmptyState,
} from "../components/states";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProducts(data);
    } catch (err) {
      setError(
        "We couldn't load products. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (isLoading) {
    return <SkeletonCard count={6} />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchProducts}
      />
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        message="There are currently no products available."
        actionLabel="Refresh"
        onAction={fetchProducts}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-xl p-4 shadow"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-40 mx-auto object-contain"
          />

          <h2 className="font-bold mt-4">
            {product.title}
          </h2>

          <p className="text-green-600 font-semibold">
            ${product.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProductsPage;