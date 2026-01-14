const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://sajansaroma29_db_user:EPShVepH2eHX8HVN@emplo11.hyiv7s8.mongodb.net/?appName=emplo11")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });