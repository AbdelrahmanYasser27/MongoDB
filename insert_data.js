const online_store = db.getSiblingDB("online_store");

//insert only missing documents. existing documents are left untouched.
function insertMissing(collection, documents, keyFields) {
    let inserted = 0;
    let alreadyPresent = 0;
    for (const doc of documents) {
        const filter = {};
        const fields = Object.assign({}, doc);
        for (const field of keyFields) {
            filter[field] = doc[field];
            delete fields[field];
        }
        const result = collection.updateOne(filter, { $setOnInsert: fields }, { upsert: true });
        if (result.upsertedCount > 0) {
            inserted++;
        } else {
            alreadyPresent++;
        }
    }
    print(`- ${collection.getName()}: inserted ${inserted}, already present ${alreadyPresent}.`);
}

// Insert categories
insertMissing(online_store.categories, [
{_id:ObjectId("C00000000000000000000001"),name:"Electronics",description:"Electronic devices, computers, laptops, smartphones, and other electronic equipment."},
{_id:ObjectId("C00000000000000000000002"),name:"Books",description:"Educational books, novels, programming books, and academic references."},
{_id:ObjectId("C00000000000000000000003"),name:"Accessories",description:"Computer accessories, phone accessories, headphones, keyboards, and mice."},
{_id:ObjectId("C00000000000000000000004"),name:"Foods",description:"Food products, snacks, beverages, and packaged food items."}
], ["_id"]);

// Insert customers
insertMissing(online_store.customers, [
{_id:ObjectId("CC0000000000000000000001"),name:"Abdelrahman Yasser",email:"abdo@gmail.com",phone:"01001234567",address:"Helwan, Cairo"},
{_id:ObjectId("CC0000000000000000000002"),name:"Mohamad Kamel",email:"Mohamad@gmail.com",phone:"01112345678",address:"Helwan, Cairo"},
{_id:ObjectId("CC0000000000000000000003"),name:"Mohamad Yousry",email:"Yousry@gmail.com",phone:"01223456789",address:"Haram, Giza"},
{_id:ObjectId("CC0000000000000000000004"),name:"Mona Ali",email:"Mona@gmail.com",phone:"01034567890",address:"Nasr City, Cairo"},
{_id:ObjectId("CC0000000000000000000005"),name:"Youssef Adel",email:"Youssef@gmail.com",phone:"01145678901",address:"Mansoura Center, Mansoura"},
{_id:ObjectId("CC0000000000000000000006"),name:"Nour Ibrahim",email:"Nour@gmail.com",phone:"01256789012",address:"Zamalek, Cairo"},
{_id:ObjectId("CC0000000000000000000007"),name:"Laila Mostafa",email:"Laila@gmail.com",phone:"01067890123",address:"Tanta Square, Tanta"},
{_id:ObjectId("CC0000000000000000000008"),name:"Karim Samir",email:"Karim@gmail.com",phone:"01178901234",address:"Maadi, Cairo"},
{_id:ObjectId("CC0000000000000000000009"),name:"Hana Tarek",email:"Hana@gmail.com",phone:"01289012345",address:"Port Said, Suez"}
], ["_id"]);

// Insert products
insertMissing(online_store.products, [
{_id:ObjectId("D00000000000000000000001"),name:"Smartphone X1",categoryId:ObjectId("C00000000000000000000001"),price:8500.0,stock:NumberInt(25),description:"6.5-inch Android smartphone"},
{_id:ObjectId("D00000000000000000000002"),name:"Laptop Pro 15",categoryId:ObjectId("C00000000000000000000001"),price:25000.0,stock:NumberInt(10),description:"15-inch laptop with 16GB RAM"},
{_id:ObjectId("D00000000000000000000003"),name:"Smart Watch",categoryId:ObjectId("C00000000000000000000001"),price:3200.0,stock:NumberInt(30),description:"Fitness and notification smart watch"},
{_id:ObjectId("D00000000000000000000004"),name:"MongoDB",categoryId:ObjectId("C00000000000000000000002"),price:350.0,stock:NumberInt(60),description:"Introduction to MongoDB and NoSQL"},
{_id:ObjectId("D00000000000000000000005"),name:"Hadoop",categoryId:ObjectId("C00000000000000000000002"),price:500.0,stock:NumberInt(30),description:"Big Data and Hadoop concepts"},
{_id:ObjectId("D00000000000000000000006"),name:"Kafka",categoryId:ObjectId("C00000000000000000000002"),price:420.0,stock:NumberInt(40),description:"Apache Kafka and distributed streaming"},
{_id:ObjectId("D00000000000000000000007"),name:"Wireless Mouse",categoryId:ObjectId("C00000000000000000000003"),price:250.0,stock:NumberInt(70),description:"Bluetooth wireless mouse"},
{_id:ObjectId("D00000000000000000000008"),name:"Mechanical Keyboard",categoryId:ObjectId("C00000000000000000000003"),price:1200.0,stock:NumberInt(35),description:"RGB mechanical keyboard"},
{_id:ObjectId("D00000000000000000000009"),name:"Bluetooth Headphones",categoryId:ObjectId("C00000000000000000000003"),price:900.0,stock:NumberInt(45),description:"Over-ear wireless headphones"},
{_id:ObjectId("D00000000000000000000010"),name:"Chocolate Box",categoryId:ObjectId("C00000000000000000000004"),price:150.0,stock:NumberInt(100),description:"Assorted chocolate box"},
{_id:ObjectId("D00000000000000000000011"),name:"Mixed Nuts",categoryId:ObjectId("C00000000000000000000004"),price:220.0,stock:NumberInt(80),description:"Roasted mixed nuts 500g"},
{_id:ObjectId("D00000000000000000000012"),name:"Orange Juice Pack",categoryId:ObjectId("C00000000000000000000004"),price:90.0,stock:NumberInt(120),description:"Pack of 6 natural orange juice bottles"}
], ["_id"]);

//Insert orders (unitPrice = product price at purchase time)
insertMissing(online_store.orders, [
  {
    customerId: ObjectId("CC0000000000000000000001"),
    orderDate: ISODate("2026-09-05T10:00:00Z"),
    status: "Delivered",
    items: [
        { productId: ObjectId("D00000000000000000000001"), productName: "Smartphone X1", unitPrice: 8500.0, quantity: NumberInt(1) },
        { productId: ObjectId("D00000000000000000000009"), productName: "Bluetooth Headphones", unitPrice: 900.0, quantity: NumberInt(1) }
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000002"),
    orderDate: ISODate("2026-09-12T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000004"), productName: "MongoDB", unitPrice: 350.0, quantity: NumberInt(2)},
        {productId: ObjectId("D00000000000000000000001"), productName: "Smartphone X1", unitPrice: 8500.0, quantity: NumberInt(2)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000003"),
    orderDate: ISODate("2026-09-20T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000007"), productName: "Wireless Mouse", unitPrice: 250.0, quantity: NumberInt(2)},
        {productId: ObjectId("D00000000000000000000008"), productName: "Mechanical Keyboard", unitPrice: 1200.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000004"),
    orderDate: ISODate("2026-10-01T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000010"), productName: "Chocolate Box", unitPrice: 150.0, quantity: NumberInt(3)},
        {productId: ObjectId("D00000000000000000000011"), productName: "Mixed Nuts", unitPrice: 220.0, quantity: NumberInt(2)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000001"),
    orderDate: ISODate("2026-10-08T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000005"), productName: "Hadoop", unitPrice: 500.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000004"), productName: "MongoDB", unitPrice: 350.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000005"),
    orderDate: ISODate("2026-10-15T10:00:00Z"),
    status: "Shipped",
    items: [
        {productId: ObjectId("D00000000000000000000002"), productName: "Laptop Pro 15", unitPrice: 25000.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000006"),
    orderDate: ISODate("2026-10-22T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000003"), productName: "Smart Watch", unitPrice: 3200.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000007"), productName: "Wireless Mouse", unitPrice: 250.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000007"),
    orderDate: ISODate("2026-11-02T10:00:00Z"),
    status: "Cancelled",
    items: [
        {productId: ObjectId("D00000000000000000000008"), productName: "Mechanical Keyboard", unitPrice: 1200.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000002"),
    orderDate: ISODate("2026-11-09T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000009"), productName: "Bluetooth Headphones", unitPrice: 900.0, quantity: NumberInt(2)},
        {productId: ObjectId("D00000000000000000000001"), productName: "Smartphone X1", unitPrice: 8500.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000008"),
    orderDate: ISODate("2026-11-14T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000006"), productName: "Kafka", unitPrice: 420.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000012"), productName: "Orange Juice Pack", unitPrice: 90.0, quantity: NumberInt(4)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000003"),
    orderDate: ISODate("2026-11-20T10:00:00Z"),
    status: "Shipped",
    items: [
        {productId: ObjectId("D00000000000000000000007"), productName: "Wireless Mouse", unitPrice: 250.0, quantity: NumberInt(3)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000009"),
    orderDate: ISODate("2026-11-25T10:00:00Z"),
    status: "Pending",
    items: [
        {productId: ObjectId("D00000000000000000000005"), productName: "Hadoop", unitPrice: 500.0, quantity: NumberInt(2)},
        {productId: ObjectId("D00000000000000000000004"), productName: "MongoDB", unitPrice: 350.0, quantity: NumberInt(3)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000004"),
    orderDate: ISODate("2026-12-01T10:00:00Z"),
    status: "Delivered",
    items: [
        {productId: ObjectId("D00000000000000000000003"), productName: "Smart Watch", unitPrice: 3200.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000008"), productName: "Mechanical Keyboard", unitPrice: 1200.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000006"),
    orderDate: ISODate("2026-12-05T10:00:00Z"),
    status: "Pending",
    items: [
        {productId: ObjectId("D00000000000000000000001"), productName: "Smartphone X1", unitPrice: 8500.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000001"),
    orderDate: ISODate("2026-12-10T10:00:00Z"),
    status: "Shipped",
    items: [
        {productId: ObjectId("D00000000000000000000011"), productName: "Mixed Nuts", unitPrice: 220.0, quantity: NumberInt(2)},
        {productId: ObjectId("D00000000000000000000010"), productName: "Chocolate Box", unitPrice: 150.0, quantity: NumberInt(1)}
    ]
  },

  {
    customerId: ObjectId("CC0000000000000000000005"),
    orderDate: ISODate("2026-12-15T10:00:00Z"),
    status: "Pending",
    items: [
        {productId: ObjectId("D00000000000000000000009"), productName: "Bluetooth Headphones", unitPrice: 900.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000004"), productName: "MongoDB", unitPrice: 350.0, quantity: NumberInt(1)},
        {productId: ObjectId("D00000000000000000000006"), productName: "Kafka", unitPrice: 420.0, quantity: NumberInt(1)}
    ]
  }
], ["customerId", "orderDate"]);

//verify that every product references an existing category
const categoryIds = online_store.categories.distinct("_id");
const orphanProducts = online_store.products.find(
    { categoryId: { $nin: categoryIds } },
    { name: 1, categoryId: 1 }
).toArray();

if (orphanProducts.length === 0) {
    print("Category reference check passed: every product belongs to an existing category.");
} else {
    print(`WARNING: ${orphanProducts.length} product(s) reference a non-existent category:`);
    printjson(orphanProducts);
}