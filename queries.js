const online_store = db.getSiblingDB("online_store");

//1- Find all products in a selected category. 
print("--- 1. Products in category: Electronics ---");
printjson(
    online_store.products.find({categoryId:ObjectId("C00000000000000000000001")}).toArray()
);

//2- Find orders placed by a specific customer.
print("--- 2. Orders placed by Abdelrahman Yasser ---");
printjson(
    online_store.orders.find({customerId:ObjectId("CC0000000000000000000001")}).sort({ orderDate: -1 }).toArray()
);

//3- Find orders within a specified date range
print("--- 3. Orders between 2026-10-01 and 2026-11-15 ---");
printjson(
    online_store.orders.find({orderDate:{$gte:ISODate("2026-10-01T00:00:00Z"),$lte: ISODate("2026-11-15T23:59:59Z") }}).sort({orderDate: 1}).toArray()
);

//4. Update the stock quantity of a product.
print("--- 4. Update stock of Laptop Pro (10 to 8) ---");
printjson(
    online_store.products.updateOne({_id: ObjectId("D00000000000000000000002")}, {$set: {stock: NumberInt(8)}})
);

print("--- After update ---");
printjson(
  online_store.products.find({ _id: ObjectId("D00000000000000000000002") },{name: 1,stock: 1 }).toArray()
);

// 5- Cancel an order or Update an order status  
print("--- 5a. Cancel Hana Tarek pending order ---");
printjson(
    online_store.orders.updateOne({customerId: ObjectId("CC0000000000000000000009"),status: "Pending" },{$set: {status:"Cancelled"}})
);
print("--- After update ---");
printjson(
    online_store.orders.find({customerId: ObjectId("CC0000000000000000000009")},{status: 1,orderDate:1}).toArray()
);

print("--- 5b. Mark Nour Ibrahim  pending order as Shipped ---");
printjson(
    online_store.orders.updateOne({customerId:ObjectId("CC0000000000000000000006"), status: "Pending"},{$set:{status:"Shipped"}})
);

print("--- After update ---");
printjson(
    online_store.orders.find({customerId: ObjectId("CC0000000000000000000006")},{status: 1,orderDate:1}).toArray()
);

//6- Find products whose price is within a given range. (500 - 1000)
print("\n--- 6. Products with price between 500 and 1000 ---");
printjson(
    online_store.products.find({price:{$gte:500, $lte: 1000}},{name:1, price:1}).sort({price: 1}).toArray()
);

