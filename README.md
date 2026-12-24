# MongoDB Project – Option 1: Online Store & Order Analytics


## How to run

All scripts use the database `online_store` and must be run in this order:

```
mongosh create_indexes.js
mongosh insert_data.js
mongosh queries.js
mongosh aggregations.js
```

## 1. Database schema and design decisions

The database has four collections.

**customers**
```
{ _id, name, email (unique), phone, address }
```

**categories**
```
{ _id, name , description }
```

**products**
```
{ _id, name, categoryId -> categories._id, price, stock, description }
```

**orders**
```
{
  _id,
  customerId -> customers._id,
  orderDate,
  status: "Pending" | "Shipped" | "Delivered" | "Cancelled",
  items: [ { productId -> products._id, productName, unitPrice, quantity } ]   // at least 1
}
```

Design decisions:

- Every collection has a `$jsonSchema` validator, so invalid documents are rejected by the database itself.
- The order total is not stored. It is computed in queries and aggregations as the sum of `unitPrice * quantity`. This avoids a stored value going out of sync with the items.
- Order `status` is limited to four values, so cancelling an order is a status update (`Cancelled`) and the order history is kept.
- Indexes support the main access patterns:
  - `customers.email` – unique index, so no two customers share an email.
  - `products (categoryId, price)` – category filters, with price range filters and sorting.
  - `orders (customerId, orderDate)` – a customer's orders, newest first.

## 2. Where embedding was used and why

**Order items are embedded inside `orders`.**

- An order item has no meaning outside its order, and items are always read together with the order.
- One read returns the whole order, with no joins.
- Each item stores `unitPrice` and `productName` as they were **at purchase time**. If the product price changes later, old orders stay correct. This is why the price is copied into the item and not looked up from `products`.
- The validator requires `items` to contain at least one element.

## 3. Where referencing was used and why

| Reference | Why it is a reference |
|---|---|
| `orders.customerId` -> `customers` | A customer has many orders over time. Embedding orders would make the customer document grow without limit and duplicate customer data. |
| `products.categoryId` -> `categories` | Many products share a category. Renaming a category then needs one update, not one per product. |
| `orders.items.productId` -> `products` | The product stays the single source of truth for name, stock and current price. Analytics join back to it with `$lookup`. |

**Rule: a product must not belong to a non-existent category.** MongoDB does not enforce foreign keys, so this is handled as follows:

1. Categories are inserted first, and their generated `_id` values are used when inserting products.
2. `categoryId` must be an `ObjectId`, which the validator checks.
3. `insert_data.js` ends with a check that finds any product whose `categoryId` has no matching category and reports it.

## 5. Additional collections and assumptions

- No extra collections were added beyond the four required ones.
- Prices use numeric types (double/int/decimal), stock and quantity are whole numbers, and `quantity` is at least 1.
- Order status values are `Pending`, `Shipped`, `Delivered` and `Cancelled`. Cancelled orders stay in the database.
- Cancelling an order does not automatically return stock. Stock is changed only by the explicit update query in `queries.js`.
