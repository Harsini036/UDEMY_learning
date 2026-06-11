//jshint esversion:6

const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const _ = require("lodash");

const app = express();

app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

main().catch(err => console.log(err));
 
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/TourismDB');
}
 
// Creating a schema (similar to collection)
const userDataSchema = new mongoose.Schema({
  name: String,
  email : String,
  age : Number,
  reviews : String
});
 
// Creating a model under the schema//
const User = mongoose.model("User", userDataSchema);
 
const user1 = new User({
  name : "Neo",
  email : "neo@gmail.com",
  age : 20,
  reviews : "User friendly"
});
//user1.save();



/* Item.insertMany([item1,item2,item3]).then (function () {
  console.log("Successfully saved all lists");
}) .catch(function (err) {
  console.log(err);
});   */


/* Item.deleteMany({name:"To complete course 1"})
      .then(res=>{
        //mongoose.connection.close();
        console.log("Successful deletion!");
      })
      .catch(err=>{
        console.log(err);
});  */ 

/* Item.find()
  .then(function(items){
    //mongoose.connection.close();
    console.log("Items name");
    items.forEach((item)=>{
      console.log(item.name);
    });
  })
  .catch(function(err){
    console.log(err);
  }); */

app.get("/", function(req, res) {
  res.render("home");
});



/* app.post("/", function(req, res){
  const day = date.getDate();
  const newItem = req.body.newItem;
  const listName = req.body.list;
 
  const newItemDB = new Item({
    name : newItem
  });

  if(listName===day){
    newItemDB.save();
    res.redirect("/");  
  }else{
    List.findOne({name:listName})
    .then(result=>{
      result.items.push(newItemDB);
      result.save();
      //console.log(result.name +":" +result.items);
      //console.log("/"+listName);
      res.redirect("/"+listName);
    })
    .catch(err=>{
      console.log(err);
  });
  }


}); */




app.get("/village", function(req, res){
  res.render("Village");
});

app.get("/city", function(req, res){
    res.render("City");
});

app.get("/feedback", function(req, res){
    res.render("Register");
});

app.post("/feedback",(req,res)=>{
    console.log(req.body); 
    const newUser = new User({
        name : req.body.username,
        email : req.body.email,
        age : req.body.userage,
        reviews : req.body.newFeedback
      });
    newUser.save()
    .then(success=>{
        console.log("saved successfully!");
        res.redirect("/");
    })
    .catch(err=>{
        console.log(err);
    });
});

app.listen(3000, function() {
  console.log("Server started on port 3000");
});
