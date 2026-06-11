import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com/";

//TODO 1: Fill in your values for the 3 types of auth.
const yourUsername = "harsini037";
const yourPassword = "harsini037";
const yourAPIKey = "d8993120-0296-43ce-80f4-24572bb28227";
const yourBearerToken = "34d0577f-8037-4d1c-b566-bb50baf7c51c";

app.get("/", (req, res) => {
  res.render("index.ejs", { content: "API Response." });
});

app.get("/noAuth", async (req, res) => {
  try{
    const response = await axios.get(API_URL+"random");
    console.log(response.data);
    res.render("index.ejs",{data:JSON.stringify(response.data)});

  }
  catch(error){
    console.log("Failed to make request due to :"+error.message);
    res.render("index.ejs", {
      error: error.message,
    });

  }
  //TODO 2: Use axios to hit up the /random endpoint
  //The data you get back should be sent to the ejs file as "content"
  //Hint: make sure you use JSON.stringify to turn the JS object from axios into a string.
});
app.get("/basicAuth", async (req, res) => {
  try {
    /* const usernamePasswordBuffer = Buffer.from(yourUsername+ ':' + yourPassword);
    const base64data = usernamePasswordBuffer.toString('base64');
    const result = axios.create({
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${base64data}`,
    }
}); */
    const result = await axios.get(
      API_URL + "all?page=2",
      {
        auth: {
          username: yourUsername,
          password: yourPassword,
        },
      });
    res.render("index.ejs", { data: JSON.stringify(result.data) });
  } catch (error) {
    res.status(404).send(error.message);
  }
});

/* app.get("/basicAuth", (req, res) => {

    try{
      const response = axios.get(
        API_URL + "/all?page=2",
        {
          auth: {
              Username: yourUsername,
              Password: yourPassword
          },
          params: { Username,Password }
        }
      );
    
      res.render("index.ejs",{data:JSON.stringify(response.data)});
  
    }
    catch(error){
    
      res.render("index.ejs", {
        error: error.message,
      });
    }

}); */

app.get("/apiKey", async (req, res) => {
  try {
    const result = await axios.get(API_URL + "filter", {
      params: {
        score: 5,
        apiKey: yourAPIKey,
      },
    });
    res.render("index.ejs", { data: JSON.stringify(result.data) });
  } catch (error) {
    res.status(404).send(error.message);
  }
});

const config = {
  headers: { Authorization: `Bearer ${yourBearerToken}` },
};

app.get("/bearerToken", async (req, res) => {
  try {
    const result = await axios.get(API_URL + "secrets/2", config);
    res.render("index.ejs", { data: JSON.stringify(result.data) });
  } catch (error) {
    res.status(404).send(error.message);
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
