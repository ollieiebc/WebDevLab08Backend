const express = require("express");
const cors = require("cors")
const axios = require("axios");

const app = express();
app.use(cors());

const PORT = 3000;

   app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
   });


   app.get("/weather", (req, res) => {
     const city = req.query.city;
     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=f3666b3bfd41624b0ef91fc2de1e5d12`;
     axios
       .get(url)
       .then((response) => {
         const weatherData = {
           temperature: response.data.main.temp,
           description: response.data.weather[0].description,
           icon: response.data.weather[0].icon,
         };
         res.json(weatherData);
       })
       .catch((error) => {
        console.log("error")
         res.status(500).json({ error: "An error has occurred." });
       });
   });

app.use((req, res, next) => {
     res.setHeader("Access-Control-Allow-Origin", "*");
     next();
   });