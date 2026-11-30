// Lab 12 - Employee Database
use("Employee");
db.createCollection("employees");
db.employees.insertMany([
 {EmpId:10,Name:"Rahul",Age:28,Dept:"IT",Salary:65000,"Email-Id":"rahul@gmail.com"},
 {EmpId:11,Name:"ABC",Age:30,Dept:"HR",Salary:55000,"Email-Id":"abc@gmail.com"},
 {EmpId:12,Name:"Priya",Age:25,Dept:"IT",Salary:75000,"Email-Id":"priya@gmail.com"},
 {EmpId:13,Name:"Amit",Age:35,Dept:"Finance",Salary:45000,"Email-Id":"amit@gmail.com"},
 {EmpId:14,Name:"Sneha",Age:27,Dept:"HR",Salary:60000,"Email-Id":"sneha@gmail.com"},
 {EmpId:15,Name:"Kiran",Age:32,Dept:"IT",Salary:28000,"Email-Id":"kiran@gmail.com"},
 {EmpId:16,Name:"Ravi",Age:40,Dept:"Finance",Salary:25000,"Email-Id":"ravi@gmail.com"}
]);
db.employees.find().pretty();
db.employees.find({}, {_id:0,Name:1,Dept:1});
db.employees.find({Dept:"IT",Salary:{$gt:50000}});
db.employees.find({Age:{$gte:25,$lte:35},Dept:{$in:["IT","HR"]}}).sort({Salary:-1});
db.employees.find().sort({Salary:-1}).limit(3);
