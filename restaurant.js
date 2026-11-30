// Lab 09 - Restaurant Database
use("RestaurantDB");
db.createCollection("restaurants");
db.restaurants.insertMany([
 {restaurant_id:"R001",name:"Spice Garden",town:"Bangalore",cuisine:"Indian",score:8,address:{street:"MG Road",zipcode:"10001"}},
 {restaurant_id:"R002",name:"Pizza Palace",town:"New York",cuisine:"Italian",score:9,address:{street:"Park Avenue",zipcode:"10002"}},
 {restaurant_id:"R003",name:"Dragon House",town:"New York",cuisine:"Chinese",score:7,address:{street:"Broadway",zipcode:"20001"}},
 {restaurant_id:"R004",name:"Burger Hub",town:"Bangalore",cuisine:"American",score:12,address:{street:"Brigade Road",zipcode:"30001"}},
 {restaurant_id:"R005",name:"Royal Biryani",town:"Hyderabad",cuisine:"Indian",score:10,address:{street:"Charminar Road",zipcode:"10005"}},
 {restaurant_id:"R006",name:"Sushi World",town:"Tokyo",cuisine:"Japanese",score:6,address:{street:"Tokyo Street",zipcode:"49001"}},
 {restaurant_id:"R007",name:"Tandoori Flames",town:"Delhi",cuisine:"Indian",score:9,address:{street:"Connaught Place",zipcode:"10008"}},
 {restaurant_id:"R008",name:"Pasta Corner",town:"Mumbai",cuisine:"Italian",score:11,address:{street:"Marine Drive",zipcode:"50001"}},
 {restaurant_id:"R009",name:"Golden Dragon",town:"Delhi",cuisine:"Chinese",score:8,address:{street:"Karol Bagh",zipcode:"10009"}},
 {restaurant_id:"R010",name:"Cafe Delight",town:"Bangalore",cuisine:"Continental",score:8,address:{street:"Indiranagar",zipcode:"60001"}}
]);
db.restaurants.find().pretty();
db.restaurants.find().sort({name:-1});
db.restaurants.find({score:{$lte:10}},{_id:0,restaurant_id:1,name:1,town:1,cuisine:1});
db.restaurants.aggregate([{$group:{_id:null,averageScore:{$avg:"$score"}}}]);
db.restaurants.find({"address.zipcode":/^1/},{_id:0,name:1,address:1});
