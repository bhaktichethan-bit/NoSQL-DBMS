// Lab 10 - Bank Database
use("BankDB");
db.createCollection("Customers");
db.Customers.insertMany([
 {Cust_id:101,Acc_Bal:1500,Acc_Type:"Z"},{Cust_id:102,Acc_Bal:2000,Acc_Type:"Z"},
 {Cust_id:103,Acc_Bal:900,Acc_Type:"A"},{Cust_id:104,Acc_Bal:1800,Acc_Type:"Z"},
 {Cust_id:105,Acc_Bal:1100,Acc_Type:"A"},{Cust_id:101,Acc_Bal:1700,Acc_Type:"Z"},
 {Cust_id:102,Acc_Bal:800,Acc_Type:"A"}
]);
db.Customers.aggregate([{$match:{Acc_Type:"Z"}},{$group:{_id:"$Cust_id",Total_Balance:{$sum:"$Acc_Bal"}}}]);
db.Customers.aggregate([{$group:{_id:"$Acc_Type",Minimum_Balance:{$min:"$Acc_Bal"},Maximum_Balance:{$max:"$Acc_Bal"}}}]);
db.Customers.find().pretty();
