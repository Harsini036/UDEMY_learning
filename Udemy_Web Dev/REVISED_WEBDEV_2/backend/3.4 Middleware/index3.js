import express from "express";

const app = express();
const port = 3000;

app.use(logger);

//custom-made logger
function logger(req,res,next){
  console.log("request method :",req.method);
  console.log("request url: ",req.url);
  next();
}

app.get("/", (req, res) => {
  res.send("Hello");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
