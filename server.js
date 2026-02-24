require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dbconnection =require("./config/dbconnection");
const authenticationRoutes = require("./routes/authenticationRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
//const UserRoutes = require("./routes/UserRouter");


const app = express();
app.use(express.json());
app.use(cors(({

    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true 
  })));

app.use("/api/auth",authenticationRoutes);
app.use("/uploads",express.static("uploads"));
app.use("/api/media", mediaRoutes);
//app.use(UserRoutes);
dbconnection();
const PORT = process.env.PORT|| 8083;
app.listen(PORT, ()=>{
  console.log(`Server running on http://localhost:${PORT}`);
})
//app.listen(process.env.port, () => {
  //  console.log(`Server running on http://localhost:${process.env.port}`);
//})