import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
const todolist = [];

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
 
  res.render("index.ejs");
});

app.post("/submit",(req,res)=>{
    const newToDo = req.body.item;
    console.log(newToDo);
    todolist.push(newToDo);
    res.render("index.ejs",{data:todolist});
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});