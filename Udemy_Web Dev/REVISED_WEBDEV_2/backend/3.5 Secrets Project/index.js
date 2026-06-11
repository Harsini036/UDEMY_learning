//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import express from "express";
import bodyParser from "body-parser";
import {dirname} from "path";
import { fileURLToPath } from "url";
const _dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;
var secretLock = 0;

app.use(bodyParser.urlencoded({extended:true}));

function secretParser(req, res, next){
    console.log(req.body);
    if(req.body.password==="ILoveProgramming"){
        secretLock = 1;
    }
    next();
}
app.use(secretParser);


app.get("/",(req,res)=>{
    res.sendFile(_dirname+"/public/index.html");
});

app.post("/check",(req,res)=>{
    if(secretLock===1){
        res.sendFile(_dirname+"/public/secret.html");
    }
    else{
        res.sendFile(_dirname+"/public/index.html");
    }
});

app.listen(port,()=>{
    console.log(`Listening to port ${port}`);
});
