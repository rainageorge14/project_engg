import { useEffect, useState } from "react";
import {
  SkeletonCard,
  ErrorMessage,
  EmptyState,
} from "../components/states";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        "https://fakestoreapi.com/carts"
      );

      if (!response.ok) {
        throw new Error("Failed to load orders");
      }

      const data = await response.json();

      setOrders(data);
    } catch (err) {
      setError(
        "We couldn't load your orders. Check your internet and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (isLoading) {
    return <SkeletonCard count={4} />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchOrders}
      />
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        message="Your future orders will appear here."
        actionLabel="Browse Products"
        onAction={() => window.location.href = "/products"}
      />
    );
  }

  return (
    <div className="grid gap-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="border rounded-xl p-4 shadow"
        >
          <h2 className="font-bold text-lg">
            Order #{order.id}
          </h2>

          <p>User ID: {order.userId}</p>

          <p>Date: {order.date}</p>
        </div>
      ))}
    </div>
  );
}

export default OrdersPage;