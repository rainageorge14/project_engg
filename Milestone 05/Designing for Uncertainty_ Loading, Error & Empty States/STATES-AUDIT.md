# STATES AUDIT

| Screen | Loading State | Error State | Empty State |
|--------|---------------|-------------|-------------|
| Orders Page | Missing | Missing | Missing |
| Products Page | Missing | Missing | Missing |
| Customers Page | Missing | Missing | Missing |
| Dashboard Page | Missing | Missing | Missing |

## Loading State Plan

- Orders Page → Skeleton cards
- Products Page → Skeleton cards
- Customers Page → Skeleton cards
- Dashboard Page → Skeleton cards

Tailwind classes:
- animate-pulse
- bg-gray-200
- rounded
- shadow

## Error State Plan

- Orders: "We couldn't load your orders. Check your internet and try again."
- Products: "We couldn't load products. Please try again."
- Customers: "We couldn't load customers right now."
- Dashboard: "Dashboard data couldn't be loaded."

## Empty State Plan

- Orders → "No orders yet"
- Products → "No products found"
- Customers → "No customers found"
- Dashboard → "No dashboard data"