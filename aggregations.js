const online_store = db.getSiblingDB("online_store");

// 7- Order Summary: each order with its customer, number of units and total amount.
print("--- 7. Order Summary ---");
printjson(
    online_store.orders.aggregate([
        { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },
        { $unwind: "$customer" },
        { $project: {
            _id: 0,
            orderId: "$_id",
            customerName: "$customer.name",
            orderDate: 1,
            status: 1,
            totalItems: { $sum: "$items.quantity" },
            totalAmount: { $sum: { $map: {
                input: "$items",
                as: "item",
                in: { $multiply: ["$$item.unitPrice", "$$item.quantity"] }
            } } }
        } },
        { $sort: { orderDate: 1 } }
    ]).toArray()
);

// 8- Sales per Category: units sold and revenue per category (cancelled orders excluded).
print("--- 8. Sales per Category ---");
printjson(
    online_store.orders.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        { $unwind: "$items" },
        { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "product" } },
        { $unwind: "$product" },
        { $lookup: { from: "categories", localField: "product.categoryId", foreignField: "_id", as: "category" } },
        { $unwind: "$category" },
        { $group: {
            _id: "$category._id",
            categoryName: { $first: "$category.name" },
            unitsSold: { $sum: "$items.quantity" },
            totalRevenue: { $sum: { $multiply: ["$items.unitPrice", "$items.quantity"] } }
        } },
        { $project: { _id: 0, categoryName: 1, unitsSold: 1, totalRevenue: 1 } },
        { $sort: { totalRevenue: -1 } }
    ]).toArray()
);

// 9- Top-Selling Products: rank products by total quantity sold (cancelled orders excluded).
print("--- 9. Top-Selling Products ---");
printjson(
    online_store.orders.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        { $unwind: "$items" },
        { $group: {
            _id: "$items.productId",
            productName: { $first: "$items.productName" },
            totalQuantitySold: { $sum: "$items.quantity" },
            totalRevenue: { $sum: { $multiply: ["$items.unitPrice", "$items.quantity"] } }
        } },
        { $project: {
            _id: 0,
            productId: "$_id",
            productName: 1,
            totalQuantitySold: 1,
            totalRevenue: 1
        } },
        { $sort: { totalQuantitySold: -1, totalRevenue: -1 } }
    ]).toArray()
);

// 10- Customer Spending: total amount spent and number of orders per customer (cancelled orders excluded).
print("--- 10. Customer Spending ---");
printjson(
    online_store.orders.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        { $addFields: {
            orderTotal: { $sum: { $map: {
                input: "$items",
                as: "item",
                in: { $multiply: ["$$item.unitPrice", "$$item.quantity"] }
            } } }
        } },
        { $group: {
            _id: "$customerId",
            numberOfOrders: { $sum: 1 },
            totalSpent: { $sum: "$orderTotal" }
        } },
        { $lookup: { from: "customers", localField: "_id", foreignField: "_id", as: "customer" } },
        { $unwind: "$customer" },
        { $project: {
            _id: 0,
            customerId: "$_id",
            customerName: "$customer.name",
            numberOfOrders: 1,
            totalSpent: 1
        } },
        { $sort: { totalSpent: -1 } }
    ]).toArray()
);
