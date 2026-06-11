//jshint esversion:6
require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const mongoose = require("mongoose");
const findOrCreate = require('mongoose-findorcreate');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const passportLocalMongoose = require("passport-local-mongoose");
const app = express();
/* const bcrypt = require('bcrypt'); //level 4
const saltRounds = 8;
const md5 = require('md5');//level 3
const encrypt = require("mongoose-encryption");
const mongooseFieldEncryption = require("mongoose-field-encryption").fieldEncryption;//level 2 */
const port = 3000;


app.use(express.static("public"));
app.set('view engine','ejs');
app.use(bodyParser.urlencoded({extended:true}));

app.use(session({
  secret: 'Neosecretsentence',
  resave: false,
  saveUninitialized: true,

}));
app.use(passport.initialize());
app.use(passport.session());


main().catch(err => console.log(err));
//console.log(process.env.SECRET);
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/userDB');
}
 
// Creating a schema (similar to collection)
const usersSchema = new mongoose.Schema({
  username : String,
  password : String,
  googleId :String,
  secret : String
});

usersSchema.plugin(passportLocalMongoose);
usersSchema.plugin(findOrCreate);
//creating a new constant for encrypting our data.
/* const secret = "Thisisourlittlesecret.";
usersSchema.plugin(encrypt, {secret:secret, encryptedFields: ['password'] }); */
/* usersSchema.plugin(mongooseFieldEncryption, {
  fields: ["password"],
  secret: process.env.SECRET,
  saltGenerator: function (secret) {
    return "1234567890123456"; 
  },
});
  */
// Creating a model under the schema//
const User = mongoose.model("User", usersSchema);

// use static authenticate method of model in LocalStrategy
passport.use(new LocalStrategy(User.authenticate()));

// use static serialize and deserialize of model for passport session support
passport.serializeUser(function(user, cb) {
  process.nextTick(function() {
    cb(null, { id: user.id, username: user.username, name: user.name });
  });
});
 
passport.deserializeUser(function(user, cb) {
  process.nextTick(function() {
    return cb(null, user);
  });
});


passport.use(new GoogleStrategy({
  clientID: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  callbackURL: "http://localhost:3000/auth/google/secrets",
  //userProfileURL:"http://googleapis.com/oauth2/v3/userinfo"
},
function(accessToken, refreshToken, profile, cb) {
  console.log(profile);
  User.findOrCreate({ googleId: profile.id }, function (err, user) {
    return cb(err, user);
  });
}
));


//mongoose will encrypt data when save() is called and decrypt when find() is called
const user1 = new User ({
  username : "Neo",
  password : "Neo"
});
//user1.save();

app.get("/",(req,res)=>{
 res.render("home");
});

app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile'] })
);

app.get("/auth/google/secrets", 
  passport.authenticate('google', { failureRedirect: '/login' }),
  function(req, res) {
    // Successful authentication, redirect home.
    res.redirect('/secrets');
  });

app.get("/register",(req,res)=>{
res.render("register");
});

app.get("/login",(req,res)=>{
    res.render("login");
});

app.get("/secrets",(req,res)=>{
  /* if(req.isAuthenticated()) {
    res.render("secrets");
  }else{
    res.redirect("/login");
  } */
  
  //secret field not null
  User.find({"secret":{$ne:null}})
  .then(foundUsers=>{
    if(foundUsers){
      //console.log(foundUsers);
      res.render("secrets",{usersWithSecrets : foundUsers});
    }
  })
  .catch(err=>{
    console.log(err);
  });
});

//deauthenticate user from session
app.get("/logout",(req,res)=>{
  req.logout((err)=>{
    if(err){
        console.log(err);
    }else{
        res.redirect("/");
    }
});
});

app.get("/submit",(req,res)=>{
  if(req.isAuthenticated()) {
    res.render("submit");
  }else{
    res.redirect("/login");
  }
});

app.post("/submit",(req,res)=>{
  const submittedSecret = req.body.secret;
  console.log(req.user.id);

  User.findById(req.user.id)
  .then(foundUser=>{
      foundUser.secret = submittedSecret;
      foundUser.save();
      res.redirect("/secrets");
  })
  .catch(err=>{
    console.log(err);
  });
});

//if server restarted we should login again, once logged in, we can move to any parts of website 
app.post("/register",(req,res)=>{
    User.register({username:req.body.username}, req.body.password, (err,user)=>{
      if(err){
        console.log(err);
        res.redirect("/register");
      }
      else{
        passport.authenticate("local") (req,res, function(){
        res.redirect("/secrets");
        });
      }
    })
  
});

app.post("/login",(req,res)=>{
  const user = new User({
    username :req.body.username,
    password : req.body.password
  });
  //use passport to login user and authenticate them
  req.login(user,(err)=>{
    if(err){
      console.log(err);
    }else{
      passport.authenticate("local")(req,res, function(){
        res.redirect("/secrets");
        });
    }
  });

    
});
app.listen(port,()=>{
console.log(`server started listening to port ${port}`);
});