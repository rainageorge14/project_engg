import { useEffect, useState } from "react";

import {
  SkeletonCard,
  ErrorMessage,
  EmptyState,
} from "../components/states";

function DashboardPage() {
  const [stats, setStats] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard");
      }

      const data = await response.json();

      setStats(data.slice(0, 4));
    } catch (err) {
      setError(
        "Dashboard data couldn't be loaded."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (isLoading) {
    return <SkeletonCard count={4} />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchDashboard}
      />
    );
  }

  if (stats.length === 0) {
    return (
      <EmptyState
        title="No dashboard data"
        message="Dashboard insights will appear here."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {stats.map((item) => (
        <div
          key={item.id}
          className="border rounded-xl p-4 shadow"
        >
          <h2 className="font-bold text-lg">
            {item.title}
          </h2>

          <p className="text-green-600 font-semibold">
            ${item.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default DashboardPage;
