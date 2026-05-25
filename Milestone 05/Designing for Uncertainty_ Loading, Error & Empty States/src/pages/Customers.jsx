import { useEffect, useState } from "react";

import {
  SkeletonCard,
  ErrorMessage,
  EmptyState,
} from "../components/states";

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(
        "https://fakestoreapi.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customers");
      }

      const data = await response.json();

      setCustomers(data);
    } catch (err) {
      setError(
        "We couldn't load customers right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  if (isLoading) {
    return <SkeletonCard count={5} />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchCustomers}
      />
    );
  }

  if (customers.length === 0) {
    return (
      <EmptyState
        title="No customers found"
        message="New customers will appear here."
      />
    );
  }

  return (
    <div className="grid gap-4">
      {customers.map((customer) => (
        <div
          key={customer.id}
          className="border rounded-xl p-4 shadow"
        >
          <h2 className="font-bold">
            {customer.name.firstname}{" "}
            {customer.name.lastname}
          </h2>

          <p>{customer.email}</p>
        </div>
      ))}
    </div>
  );
}

export default CustomersPage;