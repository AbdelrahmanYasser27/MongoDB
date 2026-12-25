const online_store = db.getSiblingDB("online_store");

// Create the collection if it does not exist, otherwise update its validator.
function ensureCollection(name, options) {
    if (online_store.getCollectionInfos({ name: name }).length === 0) {
        online_store.createCollection(name, options);
        print(`- ${name}: collection created.`);
    } else {
        online_store.runCommand(Object.assign({ collMod: name }, options));
        print(`- ${name}: collection already exists, validator updated.`);
    }
}

//create Collection 
ensureCollection("customers",{
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["name", "email"],
            properties:{
                name: {bsonType:"string"},
                email: {bsonType: "string", pattern: "^\\S+@\\S+\\.\\S+$"},
                phone:{bsonType:"string"},
                address:{bsonType:"string"}
            }
        }
    }
});

ensureCollection("categories",{
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["name"],
            properties:{
                name:{bsonType:"string"},
                description:{bsonType:"string"}
            }
        }
    }
});

ensureCollection("products",{
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["name", "categoryId", "price", "stock"],
            properties:{
                name:{bsonType:"string"},
                categoryId:{bsonType:"objectId"},
                price:{bsonType:["double", "int", "decimal"]
                    ,minimum: 0},
                stock:{bsonType:"int",minimum: 0},
                description:{bsonType:"string"}
            }
        }
    }
});


ensureCollection("orders",{
    validator:{
        $jsonSchema:{
            bsonType:"object",
            required:["customerId", "orderDate", "status", "items"],
            properties:{
                customerId: { bsonType: "objectId" },
                orderDate: { bsonType: "date" },
                status:{enum: ["Pending", "Shipped", "Delivered", "Cancelled"]},// improvement through AI
                items:{
                    bsonType: "array",
                    minItems:1,
                    items:{
                        bsonType: "object",
                        required: ["productId", "productName", "unitPrice", "quantity"],
                            properties: {
                            productId:{ bsonType: "objectId" },
                            productName:{ bsonType: "string" },     
                            unitPrice:{ bsonType: ["double", "int", "decimal"], minimum: 0 },
                            quantity:{ bsonType: "int", minimum: 1 }
                        }
                    }
                } 
            }
        }
    },
    validationLevel:"strict",
    validationAction:"error"
});

// create indexes
online_store.customers.createIndex({email:1}, {unique:true, name:"idx_unique_email"});
online_store.products.createIndex({categoryId:1, price:1}, { name:"idx_product_category_price" });
online_store.orders.createIndex({customerId: 1,orderDate: -1 },{name: "idx_order_customer_date" });

