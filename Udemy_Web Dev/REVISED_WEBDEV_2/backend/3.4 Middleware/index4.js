import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import { fileURLToPath } from "url";
const _dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
  res.sendFile(_dirname+"/public/index.html");
});

app.post("/submit",(req,res)=>{
  //console.log(req.body);
  //console.log(req.body.street);
  console.log(req.body.street+req.body.pet+" "+'👽');
  const bandName = req.body.street+req.body.pet+" "+'👽';
  res.send('<h1>Your band name</h1>'+bandName);
  //res.send(bandName);
});


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
