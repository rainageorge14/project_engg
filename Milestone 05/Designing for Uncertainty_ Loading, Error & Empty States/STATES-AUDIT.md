# STATES AUDIT REPORT

## Orders Page
- Loading State: Blank screen while fetching orders
- Error State: No visible error shown
- Empty State: No message shown when orders are empty

## Products Page
- Loading State: Blank screen while fetching products
- Error State: No visible error shown
- Empty State: No products message missing

## Customers Page
- Loading State: Blank UI while loading customers
- Error State: No retry option shown
- Empty State: Empty list has no guidance

## Dashboard Page
- Loading State: Dashboard widgets appear late with no loading indicator
- Error State: Failed requests are silent
- Empty State: No fallback UI for empty metrics

---

# Loading State Plan

- Orders & Products:
  Use skeleton cards because lists visually benefit from layout placeholders.

- Dashboard:
  Use spinner because metrics are small widgets.

Skeleton classes:
- animate-pulse
- bg-gray-200
- rounded
- h-4
- h-3

---

# Error Message Plan

## Orders
"We couldn't load your orders. Check your connection and try again."

## Products
"Products failed to load. Please retry."

## Customers
"We couldn't fetch customers right now."

## Dashboard
"Dashboard data is unavailable currently."

---

# Empty State Plan

## Orders
Title: No orders yet
Message: Your first order will appear here.
CTA: Browse Products

## Products
Title: No products found
Message: There are currently no products available.

## Customers
Title: No customers available
Message: New customers will appear here.

## Dashboard
Title: No analytics available
Message: Dashboard metrics are currently empty.
