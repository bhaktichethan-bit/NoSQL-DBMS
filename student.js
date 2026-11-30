// Lab 11 - Student Database
use("StudentDB");
db.createCollection("Students");
db.Students.insertMany([
 {Rollno:10,Name:"Rahul",Age:20,ContactNo:"9876543210","Email-Id":"rahul@gmail.com"},
 {Rollno:11,Name:"ABC",Age:21,ContactNo:"9876543211","Email-Id":"abc@gmail.com"},
 {Rollno:12,Name:"Priya",Age:19,ContactNo:"9876543212","Email-Id":"priya@gmail.com"},
 {Rollno:13,Name:"Amit",Age:22,ContactNo:"9876543213","Email-Id":"amit@gmail.com"},
 {Rollno:14,Name:"Sneha",Age:20,ContactNo:"9876543214","Email-Id":"sneha@gmail.com"}
]);
db.Students.updateOne({Rollno:10},{$set:{"Email-Id":"rahul123@gmail.com"}});
db.Students.updateOne({Rollno:11,Name:"ABC"},{$set:{Name:"FEM"}});
db.Students.find().pretty();
