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
  await mongoose.connect('mongodb://127.0.0.1:27017/wikiDB');
}
 
// Creating a schema (similar to collection)
const articlesSchema = new mongoose.Schema({
  title: String,
  content : String
});
 
// Creating a model under the schema//
const Article = mongoose.model("Article", articlesSchema);

const article1 = new Article({
    title : "JAVA",
    content: "Java is one of the most popular OOP language used. I have been using Java for trying algorithms problem in Leetcode and currently interested in learning Java Backend."
});
//article1.save();

/* 
//get all articles - GET    
app.get("/articles",(req,res)=>{
   Article.find()
   .then(articles=>{
    console.log("All articles retrived from db.");
    //console.log(articles);
    res.send(articles);
    }
    )
    .catch(err=>{
      console.log(err);
      res.send(err);
    });
});


//post a article
app.post("/articles",(req,res)=>{
  const newArticle = new Article({
    title : req.body.title,
    content : req.body.content
  });
  newArticle.save().
  then(result => {
    res.send("Posted article successfull");
  })
 .catch(err=>{
    res.send("Error occurred!");
 })
  
});

//delete all the articles
app.delete("/articles",(req,res)=>{
     Article.deleteMany().
     then(success=>{
        res.send("Successfull deletion of all articles!");
     })
     .catch(err=>{
        res.send(err);
     });
}); */
 
//using app.route() for route chaining
app.route('/articles').get((req,res)=>{
    Article.find()
    .then(articles=>{
     console.log("All articles retrived from db.");
     //console.log(articles);
     res.send(articles);
     }
     )
     .catch(err=>{
       console.log(err);
       res.send(err);
     });
 })
 .post((req,res)=>{
    const newArticle = new Article({
      title : req.body.title,
      content : req.body.content
    });
    newArticle.save().
    then(result => {
      res.send("Posted article successfull");
    })
   .catch(err=>{
      res.send("Error occurred!");
   })
    
  })
  .delete((req,res)=>{
    Article.deleteMany().
    then(success=>{
       res.send("Successfull deletion of all articles!");
    })
    .catch(err=>{
       res.send(err);
    });
});


//fetch particular article using route /articles/Java
/* app.get("/articles/:specific",(req,res)=>{
    const specific = req.params.specific;
    console.log(specific);
    Article.findOne({title:specific})
    .then(foundArticle =>{
      
        if(foundArticle){
             res.send(foundArticle);
        }
        else{
          res.send("No article found!");
        }
    })
    .catch(err=>{
      console.log(err);
      res.send(err);
  });
    
  }); */

//////////////////////////////////////////// ROUTE FOR SPECIFIC PATHS //////////////////////////
 app.route("/articles/:specific").get((req,res)=>{
    const specific = req.params.specific;
    console.log(specific);
    Article.findOne({title:specific})
    .then(foundArticle =>{
      
        if(foundArticle){
             res.send(foundArticle);
        }
        else{
          res.send("No article found!");
        }
    })
    .catch(err=>{
      console.log(err);
      res.send(err);
  });
    
  })
 .put((req,res)=>{
    const specific = req.params.specific;
    //console.log(specific);
    Article.findOneAndUpdate({title:specific},{title:req.body.title, content:req.body.content},{
        overwrite: true
      })
    .then(foundArticle =>{   
        if(foundArticle){
             res.send("Article updated successfully");
        }
        else{
          res.send("No article found!");
        }
    })
    .catch(err=>{
      console.log(err);
      res.send(err);
  });

 })
 .patch((req,res)=>{
    const specific = req.params.specific;
    //console.log(specific);
    Article.findOneAndUpdate({title:specific},{$set :req.body})//only fields that is sent by user will be replaced
    .then(foundArticle =>{   
        if(foundArticle){
             res.send("Article updated successfully");
        }
        else{
          res.send("No article found!");
        }
    })
    .catch(err=>{
      console.log(err);
      res.send(err);
  });

 })
 .delete((req,res)=>{
    const specific = req.params.specific;
    //console.log(specific);
    Article.findOneAndDelete({title:specific})//only fields that is sent by user will be replaced
    .then(foundArticle =>{   
        if(foundArticle){
             res.send("Deleted article successfully!");
        }
        else{
          res.send("No article found!");
        }
    })
    .catch(err=>{
      console.log(err);
      res.send(err);
  });

 });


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



let port = process.env.PORT;
if (port == null || port == "") {
  port = 3000;
}
app.listen(3000, function() {
  console.log("Server started on port 3000");
});