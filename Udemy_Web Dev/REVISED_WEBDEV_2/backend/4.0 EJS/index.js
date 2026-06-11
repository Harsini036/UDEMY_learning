import express from "express";
const app = express();
const port = 3000;

app.get("/",(req,res)=>{
    const date1 = new Date();
    let day1 = date1.getDay();
    //console.log(day1);

    let type = "a weekday";
    let advice = "its time to work";
    if(day1 == 0 || day1==1){
        type = "the weekend";
        advice = "its time to have fun";
    }
    res.render("index.ejs",{dayType:type,advice:advice});
});
app.listen(port,()=>{
    console.log(`server running on port ${port}`);
});