import express from "express";
import bodyParser from "body-parser";
import geoip from "geoip-lite";
import axios from "axios";

const app = express();
const port = 3000;


app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
 
  res.render("index.ejs");
});

app.post("/submit",async (req,res)=>{
  try{
    console.log(req.body);

var ip = "207.97.227.239";
var geo = geoip.lookup(ip);
console.log(geo);
const lat = geo.ll[0];
const lon = geo.ll[1];
console.log(lat);
    const newinfo = await axios(`https://api.openweathermap.org/data/2.5/weather?q=${req.body.city}&appid=1252a48628fdd160a4e35190afb5d915&units=metric`);
    console.log("Weather info");
    console.log(newinfo.data);
    res.render("index.ejs",{citydata:req.body.city,tempdata:newinfo.data.main,winddata:newinfo.data.wind,});

  }catch(error){
    console.log(error.message);
    res.render("index.ejs", {
      error: error.message,
    });
  }

});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});