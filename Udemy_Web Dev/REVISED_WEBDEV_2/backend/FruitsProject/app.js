const mongoose = require('mongoose');
 
main().catch(err => console.log(err));
 
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fruitsDB');
}
 
// Creating a schema (similar to collection)
const fruitSchema = new mongoose.Schema({
  name: {
    type:String,
    required:[true,"Please check you data entry, no name specified!"]
  },
  rating: {
    type:Number,
    min:1,
    max:10
  },
  review: String
});
 
// Creating a model under the schema//
const Fruit = mongoose.model("Fruit", fruitSchema);
 
const fruit = new Fruit ({
  name: "Peaches",
  rating: 10,
  review : "Pretty solid as a fruit."
});

const greenapple = new Fruit({
  name:"Green apple",
  rating:9,
  review:"fav fruit of john"
});
 
//fruit.save(); 
greenapple.save();
 
const personSchema = new mongoose.Schema({
    name: String,
    age: Number,
    favFruit : fruitSchema
  });
   
  const Person = mongoose.model("Person", personSchema);
   
  const person = new Person ({
    name: "Jansi",
    age: 37,
    //favFruit:pineapple
  })
   
//person.save();
   
 /*  const kiwi = new Fruit ({
    name: "Kiwi",
    score: 10,
    review: "The best fruit!"
  });
   
  const orange = new Fruit({
    name: "Orange",
    score: 4,
    review: "Too sour for me"
  });
   
  const banana = new Fruit({
    name: "Banana",
    score: 3,
    review: "Weird texture"
  }); */
   
/*   Fruit.insertMany([kiwi, orange, banana]).then (function () {
    console.log("Successfully saved all the fruits to fruitsDB.");
  }) .catch(function (err) {
    console.log(err);
  }); */


  const person1Schema = new mongoose.Schema({
    name:String,
    age :Number,
    address :String
  });

  const Person1 = mongoose.mongoose.model("Person1",person1Schema);

  const person1 = new Person1({
    name:"George",
    age : 30,
    address : "K Nagar, Madurai"
  });

  //person1.save();
  const person2 = new Person1({
    name:"Sita",
    age : 20,
    address : "GJ Nagar, Madurai"
  });
  const person3 = new Person1({
    name:"Mala",
    age : 13,
    address : "PTR Nagar, Madurai"
  });

/* Person1.insertMany([person2,person3]).then (function () {
    console.log("Successfully saved all the person objects.");
  }) .catch(function (err) {
    console.log(err);
  });
 */
Person.updateOne({name:"John"},{favFruit:greenapple})
      .then(res=>{
        //mongoose.connection.close();
        console.log(res);
      })
      .catch(err=>{
        console.log(err);
});

Fruit.deleteMany({name:"Banana"})
      .then(res=>{
        //mongoose.connection.close();
        console.log("Successful deletion!");
      })
      .catch(err=>{
        console.log(err);
});

Fruit.find()
  .then(function(fruits){
    mongoose.connection.close();
    console.log("Fruits name");
    fruits.forEach((fruit)=>{
      console.log(fruit._id+" : "+fruit.name);
    });
  })
  .catch(function(err){
    console.log(err);
  });



